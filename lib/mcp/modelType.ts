import mongoose, { type Model } from "mongoose";
import connectDB from "@/lib/db";
import { refreshSite } from "@/lib/refreshSite";
import { compareSaved } from "./compare";
import { SiteError, type ContentType, type Doc, type ItemSummary } from "./types";

/*
  One Mongoose model (the same collections the admin panel writes) as an MCP
  content type. Writes go through the model's own validation with
  `document.save()`, so publish-time rules such as the university's
  "required once published" fields apply exactly as they do in the admin.

  Each top-level field sent replaces the stored value whole (objects and lists
  included); a field sent as null is cleared. Unknown fields are refused with
  the list of known ones.
*/

export interface ModelTypeConfig {
  key: string;
  label: string;
  description: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  model: () => Model<any>;
  /** Field shown as the item's title in lists ("title", "name", "question"). */
  titleField: string;
  /** Whether items have a unique `slug` (found by id or slug, slug made from the title when left out). */
  hasSlug: boolean;
  /** Extra short fields shown in list_items. */
  summaryFields?: string[];
  /** Fields the connector never sets (fixed by the site); dropped from what is sent, with a note in the result. */
  lockedFields?: string[];
  /** Public path of a stored item, or null when it has no page of its own (or is a draft). */
  pathOf?: (doc: Doc) => string | null;
  /** Paths to refresh after a change (before and after the save). */
  refreshPaths: (before: Doc | null, after: Doc | null) => string[];
  /** Fills in or enforces values before validation. `existing` is null on create. */
  prepare?: (body: Doc, existing: Doc | null) => void;
  /** Extra checks on the item as it would be saved; returns problems. */
  check?: (merged: Doc) => string[];
  canCreate?: boolean;
  canDelete?: boolean;
}

const SERVER_FIELDS = new Set(["_id", "id", "__v", "createdAt", "updatedAt", "path", "status_note"]);

export const slugify = (v: string) =>
  v
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
    .replace(/-+$/g, "");

/** Top-level fields of a schema (nested paths collapse to their first segment). */
function schemaFields(model: Model<unknown>): string[] {
  const out = new Set<string>();
  for (const p of Object.keys(model.schema.paths)) {
    const top = p.split(".")[0];
    if (!SERVER_FIELDS.has(top)) out.add(top);
  }
  return [...out];
}

/** Plain JSON of a stored document: string id, ISO dates, no Mongo internals. */
function toPlain(doc: Doc, cfg: ModelTypeConfig): Doc {
  const json = JSON.parse(JSON.stringify(doc)) as Doc;
  const { _id, __v, ...rest } = json;
  void __v;
  const path = cfg.pathOf?.(json);
  return { id: String(_id ?? doc._id), ...rest, ...(path ? { path } : {}) };
}

function summarize(doc: Doc, cfg: ModelTypeConfig): ItemSummary {
  const plain = toPlain(doc, cfg);
  const extra: Doc = {};
  for (const f of cfg.summaryFields ?? []) {
    const v = plain[f];
    if (v !== undefined && v !== null && v !== "") extra[f] = typeof v === "string" && v.length > 120 ? `${v.slice(0, 120)}…` : v;
  }
  return {
    id: String(plain.id),
    title: String(plain[cfg.titleField] ?? ""),
    ...(cfg.hasSlug ? { slug: String(plain.slug ?? "") } : {}),
    ...(plain.status ? { status: String(plain.status) } : { status: "published" }),
    ...(plain.path ? { path: plain.path } : {}),
    ...extra,
    ...(plain.updatedAt ? { updatedAt: String(plain.updatedAt) } : {}),
  };
}

function idQuery(key: string, hasSlug: boolean): Record<string, unknown> {
  const k = key.trim();
  const isId = mongoose.isValidObjectId(k) && /^[a-f0-9]{24}$/i.test(k);
  if (isId) return hasSlug ? { $or: [{ _id: k }, { slug: k }] } : { _id: k };
  if (hasSlug) return { slug: k };
  throw new SiteError(400, `"${k}" is not an item id. Use list_items to find the id.`);
}

/** Mongoose validation and cast errors as one readable message. */
function saveError(err: unknown): never {
  if (err instanceof mongoose.Error.ValidationError) {
    const msgs = Object.values(err.errors).map((e) => {
      if (e instanceof mongoose.Error.CastError) return `${e.path}: expected ${e.kind}, got ${JSON.stringify(e.value)?.slice(0, 80)}.`;
      if ((e as { kind?: string }).kind === "required") return `${e.path} is required.`;
      if ((e as { kind?: string }).kind === "enum") {
        const allowed = (e as { properties?: { enumValues?: unknown[] } }).properties?.enumValues;
        return `${e.path} must be one of: ${(allowed ?? []).join(", ")}.`;
      }
      return `${e.path}: ${e.message}`;
    });
    throw new SiteError(400, msgs.slice(0, 25).join(" "));
  }
  if (err instanceof mongoose.Error.CastError) throw new SiteError(400, `${err.path}: expected ${err.kind}.`);
  if ((err as { code?: number })?.code === 11000) {
    const key = Object.keys((err as { keyValue?: Doc }).keyValue ?? { slug: 1 })[0];
    throw new SiteError(409, `Another item already uses that ${key}.`);
  }
  throw err;
}

export function modelType(cfg: ModelTypeConfig): ContentType {
  const fieldsOf = () => schemaFields(cfg.model() as Model<unknown>);

  async function find(key: string) {
    await connectDB();
    const doc = await cfg.model().findOne(idQuery(key, cfg.hasSlug));
    if (!doc) throw new SiteError(404, `No ${cfg.label.toLowerCase()} item with id${cfg.hasSlug ? " or slug" : ""} "${key}". Use list_items to find it.`);
    return doc;
  }

  /** The sent fields, checked against the schema; locked and server fields dropped. */
  function clean(input: Doc, errors: string[], dropped: string[]): Doc {
    const known = fieldsOf();
    const out: Doc = {};
    for (const [k, v] of Object.entries(input)) {
      if (SERVER_FIELDS.has(k)) continue;
      if (cfg.lockedFields?.includes(k)) {
        dropped.push(k);
        continue;
      }
      if (!known.includes(k)) {
        errors.push(`"${k}" is not a field of this type. Fields: ${known.filter((f) => !cfg.lockedFields?.includes(f)).join(", ")}.`);
        continue;
      }
      out[k] = v;
    }
    if (cfg.hasSlug && typeof out.slug === "string") {
      const s = slugify(out.slug);
      if (!s) errors.push("slug is empty after cleaning; use lowercase words joined by hyphens.");
      out.slug = s;
    }
    if ("status" in out && out.status !== "draft" && out.status !== "published") errors.push('status must be "draft" or "published".');
    return out;
  }

  function refresh(before: Doc | null, after: Doc | null) {
    refreshSite(cfg.refreshPaths(before ? JSON.parse(JSON.stringify(before)) : null, after ? JSON.parse(JSON.stringify(after)) : null));
  }

  const type: ContentType = {
    key: cfg.key,
    label: cfg.label,
    description: cfg.description,
    async list() {
      await connectDB();
      const docs = (await cfg.model().find({}).sort({ updatedAt: -1 }).lean()) as Doc[];
      return docs.map((d) => summarize(d, cfg));
    },
    async get(id) {
      return toPlain((await find(id)).toObject(), cfg);
    },
    async update(id, changes) {
      const errors: string[] = [];
      const dropped: string[] = [];
      const body = clean(changes, errors, dropped);
      if (errors.length) throw new SiteError(400, errors.slice(0, 20).join(" "));
      if (!Object.keys(body).length) {
        throw new SiteError(400, dropped.length ? `${dropped.join(", ")} cannot be changed: the site fixes them.` : "Nothing to change: pass the fields to update in `changes`.");
      }
      const doc = await find(id);
      const before = doc.toObject() as Doc;
      cfg.prepare?.(body, before);
      for (const [k, v] of Object.entries(body)) doc.set(k, v === null ? undefined : v);
      const problems = cfg.check?.(doc.toObject() as Doc) ?? [];
      if (problems.length) throw new SiteError(400, problems.slice(0, 20).join(" "));
      try {
        await doc.save();
      } catch (err) {
        saveError(err);
      }
      const after = doc.toObject() as Doc;
      refresh(before, after);
      const plainAfter = toPlain(after, cfg);
      const sent = Object.fromEntries(Object.entries(changes).filter(([k]) => k in body));
      const result = compareSaved(String(plainAfter.id), String(plainAfter[cfg.titleField] ?? ""), sent, plainAfter, true);
      // Values the site filled in or changed itself (e.g. a cleaned slug, a computed read time) show up in `differs`.
      return dropped.length ? { ...result, differs: [...result.differs, ...dropped.map((field) => ({ field, savedValue: "(fixed by the site; not changed)" }))] } : result;
    },
  };

  if (cfg.canCreate !== false) {
    type.create = async (data) => {
      const errors: string[] = [];
      const dropped: string[] = [];
      const body = clean(data, errors, dropped);
      if (cfg.hasSlug && !body.slug && typeof body[cfg.titleField] === "string") body.slug = slugify(String(body[cfg.titleField]));
      body.status ??= "draft";
      if (errors.length) throw new SiteError(400, errors.slice(0, 20).join(" "));
      cfg.prepare?.(body, null);
      await connectDB();
      const Model = cfg.model();
      if (cfg.hasSlug && body.slug && (await Model.exists({ slug: body.slug }))) {
        throw new SiteError(409, `An item with slug "${body.slug}" already exists.`);
      }
      const doc = new Model(body);
      const problems = cfg.check?.(doc.toObject() as Doc) ?? [];
      if (problems.length) throw new SiteError(400, problems.slice(0, 20).join(" "));
      try {
        await doc.save();
      } catch (err) {
        saveError(err);
      }
      const saved = doc.toObject() as Doc;
      refresh(null, saved);
      return summarize(saved, cfg);
    };
  }

  if (cfg.canDelete !== false) {
    type.remove = async (id) => {
      const doc = await find(id);
      const before = doc.toObject() as Doc;
      await cfg.model().deleteOne({ _id: doc._id });
      refresh(before, null);
      return summarize(before, cfg);
    };
  }

  return type;
}

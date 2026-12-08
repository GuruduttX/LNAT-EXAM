import { revalidatePath } from "next/cache";
import { pagesCollection } from "./db";
import { conform, mergeContent } from "./content";
import { META_FIELDS, PAGE_DEFS } from "./registry";
import type { PageDef } from "./types";
import { canHide, redirectError } from "./visibility";

/*
  Read and write side of the "page" content type (code-built page copy). A
  page's view is its content (code defaults with the stored edits laid over
  them, {{tokens}} left as they are so an edit keeps them) plus a few
  read-only fields describing the page. Pages that can be hidden also show
  pageStatus ("live" | "hidden") and redirectTo, stored beside the content.
*/

export class PageEditError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message);
  }
}

export function findPageDef(id: string): PageDef | undefined {
  const key = id.trim();
  const norm = (p: string) => p.replace(/\/+$/, "") || "/";
  return PAGE_DEFS.find((d) => d.id === key) ?? PAGE_DEFS.find((d) => d.scope !== "layout" && norm(d.path) === norm(key));
}

export async function listPages() {
  const stored = await (await pagesCollection())
    .find({}, { projection: { _id: 0, id: 1, updatedAt: 1, content: 1, status: 1 } })
    .toArray();
  const byId = new Map(stored.map((s) => [s.id, s]));
  return PAGE_DEFS.map((d) => {
    const s = byId.get(d.id);
    return {
      id: d.id,
      pageTitle: d.title,
      pageGroup: d.group,
      pagePath: d.path,
      ...(canHide(d) ? { pageStatus: s?.status === "hidden" ? "hidden" : "live" } : {}),
      edited: s ? Object.keys(s.content ?? {}) : [],
      updatedAt: s?.updatedAt ?? null,
    };
  });
}

export async function pageView(def: PageDef) {
  const doc = await (await pagesCollection()).findOne({ id: def.id }, { projection: { _id: 0 } });
  const content = doc ? mergeContent(def.defaults, doc.content) : def.defaults;
  return {
    id: def.id,
    pageTitle: def.title,
    pageGroup: def.group,
    pagePath: def.path,
    ...(def.notes ? { pageNotes: def.notes } : {}),
    edited: doc ? Object.keys(doc.content ?? {}) : [],
    updatedAt: doc?.updatedAt ?? null,
    ...(canHide(def) ? { pageStatus: doc?.status === "hidden" ? "hidden" : "live", redirectTo: doc?.redirectTo ?? "" } : {}),
    ...content,
  };
}

/** "/about/" → "/about" (revalidatePath wants the route without a trailing slash). */
const routeOf = (p: string) => p.replace(/\/+$/, "") || "/";

/** Refreshes the pages a saved page's copy shows on. Never throws. */
function refreshAfterSave(def: PageDef, visibilityChange: boolean) {
  try {
    const refresh = (p: string) => (p.includes("[") ? revalidatePath(routeOf(p), "page") : revalidatePath(routeOf(p)));
    // Site-wide blocks show everywhere; hiding a page also changes the sitemap.
    if (def.scope === "layout" || visibilityChange) revalidatePath("/", "layout");
    else refresh(def.path);
    for (const p of def.alsoRevalidate ?? []) refresh(p);
    revalidatePath("/sitemap.xml");
    revalidatePath("/sitemap-pages.xml");
  } catch (error) {
    console.error("[pages] revalidate failed", error);
  }
}

/**
 * Saves the top-level fields in `changes`. Each field replaces the stored value
 * whole after it has been checked against the page's shape; `null` removes the
 * edit so the field goes back to its code default.
 */
export async function savePage(def: PageDef, changes: unknown) {
  if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
    throw new PageEditError(400, "Send a JSON object of the fields to change.");
  }

  const errors: string[] = [];
  const set: Record<string, unknown> = {};
  const unset: Record<string, ""> = {};
  const known = Object.keys(def.defaults);

  // Objects are checked against the page as it is now (defaults + earlier edits), so
  // sending a few sub-fields of an object (one key of `meta`) keeps the object's
  // other sub-fields, earlier edits included.
  const col = await pagesCollection();
  const stored = await col.findOne({ id: def.id }, { projection: { _id: 0, content: 1 } });
  const current = (stored?.content ? mergeContent(def.defaults, stored.content) : def.defaults) as Record<string, unknown>;

  const given = changes as Record<string, unknown>;
  for (const [field, value] of Object.entries(given)) {
    if ((META_FIELDS as readonly string[]).includes(field) || field === "pageStatus" || field === "redirectTo") continue;
    if (!(field in def.defaults)) {
      errors.push(`"${field}" is not a field of this page. Fields: ${known.join(", ")}.`);
      continue;
    }
    if (value === null) unset[`content.${field}`] = "";
    else set[`content.${field}`] = conform(value, current[field], field, errors);
  }

  // Hiding: stored beside the content. The path is stored too, for the sitemap.
  const visibilityChange = "pageStatus" in given || "redirectTo" in given;
  if (visibilityChange) {
    const status = given.pageStatus;
    const target = given.redirectTo === null ? "" : typeof given.redirectTo === "string" ? given.redirectTo.trim() : given.redirectTo;
    if (!canHide(def)) {
      if (status === "hidden" || (typeof target === "string" && target)) {
        errors.push(`${def.title} cannot be hidden: site-wide blocks, templates and the home page always show.`);
      }
    } else {
      if (status === "hidden") Object.assign(set, { status: "hidden", path: def.path });
      else if (status === "live" || status === null) Object.assign(unset, { status: "", path: "" });
      else if (status !== undefined) errors.push('pageStatus must be "live" or "hidden".');
      if (target !== undefined) {
        const problem = typeof target === "string" ? redirectError(target, def.path) : "redirectTo must be text.";
        if (problem) errors.push(problem);
        else if (target) set.redirectTo = target;
        else unset.redirectTo = "";
      }
    }
  }

  if (!errors.length && def.validate) {
    // The copy as it would read after this save: defaults, earlier edits, these changes.
    const after: Record<string, unknown> = { ...current };
    for (const [key, value] of Object.entries(set)) if (key.startsWith("content.")) after[key.slice(8)] = value;
    for (const key of Object.keys(unset)) if (key.startsWith("content.")) after[key.slice(8)] = (def.defaults as Record<string, unknown>)[key.slice(8)];
    errors.push(...def.validate(after));
  }

  if (errors.length) throw new PageEditError(400, errors.slice(0, 20).join(" "));
  if (!Object.keys(set).length && !Object.keys(unset).length) {
    throw new PageEditError(400, `Nothing to change. Fields: ${known.join(", ")}.`);
  }

  await col.updateOne(
    { id: def.id },
    {
      $set: { id: def.id, updatedAt: new Date().toISOString(), ...set },
      ...(Object.keys(unset).length ? { $unset: unset } : {}),
    },
    { upsert: true }
  );

  refreshAfterSave(def, visibilityChange);
}

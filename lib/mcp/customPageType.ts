import { randomUUID } from "crypto";
import {
  CustomPageError,
  customPagePath,
  customPageSlug,
  customPagesCollection,
  mergeUpdate,
  normalizeCustomPage,
  type CustomPage,
} from "@/lib/customPages";
import { refreshSite } from "@/lib/refreshSite";
import { compareSaved } from "./compare";
import { SiteError, type ContentType, type Doc, type ItemSummary } from "./types";

/* Custom pages (lib/customPages.ts) as the MCP "custom_page" content type. */

function wrap<T>(fn: () => Promise<T>): Promise<T> {
  return fn().catch((err) => {
    if (err instanceof CustomPageError) throw new SiteError(400, err.message);
    if ((err as { code?: number })?.code === 11000) throw new SiteError(409, "That slug is already used by another custom page.");
    throw err;
  });
}

const view = (p: CustomPage): Doc => ({ ...p, path: customPagePath(p.slug) });

function summarize(p: CustomPage): ItemSummary {
  return { id: p.id, title: p.title, slug: p.slug, status: p.status, path: customPagePath(p.slug), updatedAt: p.updatedAt };
}

async function find(key: string) {
  const pages = await customPagesCollection();
  const page = await pages.findOne({ $or: [{ id: key.trim() }, { slug: key.trim() }] }, { projection: { _id: 0 } });
  if (!page) throw new SiteError(404, `No custom page with id or slug "${key}". Use list_items to find it.`);
  return { pages, page };
}

export function customPageType(adminUrl: string): ContentType {
  return {
    key: "custom_page",
    label: "Custom pages (brand-new pages)",
    description:
      "Brand-new pages made here, at /<slug>, all drawn with one shared template in the site's style (navy and gold hero with a " +
      "breadcrumb, sections, FAQ, enquiry call-to-action, the site's navbar and footer). Use this when the user wants a new landing or " +
      "info page; existing pages built in code are the 'page' type, blog articles 'blog', universities 'university', topic hubs " +
      "'topic'. Fields: title (required; also the H1 when hero.heading is empty), slug (made from title when empty; slugs of existing " +
      "site sections such as 'about', 'blog', 'faq', 'topics', 'universities', 'free-resources', 'how-to-apply' are refused), status " +
      "('draft' | 'published'), meta {title, description, ogImage, noindex (boolean)}, hero {eyebrow, heading, subheading, image, " +
      "imageAlt, primaryButton {label, href}, secondaryButton {label, href}}, sections[] (in page order, each with a type): " +
      "{type:'text', heading, paragraphs[]} | {type:'imageText', heading, paragraphs[], image, imageAlt, imageSide 'left'|'right'} | " +
      "{type:'list', heading, intro, items[]} (tick list) | {type:'cards', heading, intro, cards[{title, text, image, href}]} | " +
      "{type:'image', image, imageAlt, caption} | {type:'table', heading, columns[], rows[[cell, ...]]} | {type:'cta', heading, text, " +
      "button {label, href}}; faqs[{q, a}] (plain text; also FAQ schema), showEnquiryForm (default true: the 'Talk to an LNAT mentor' " +
      "block that opens the enquiry form). Text is plain: no HTML; use **bold**, ==highlight== (gold), [anchor](/path) and tokens " +
      "such as {{BRAND.whatsappUrl}}, {{BRAND.email}}. Links: a site path, #enquiry, https://, tel: or mailto:. Images: https URLs " +
      "(upload_image gives one). update_item: top-level fields replace the stored ones (send all sections when changing one); inside " +
      "meta and hero, sub-fields left out keep their value. Changing the slug moves the page and its old URL permanently redirects to " +
      `the new one. A draft can be previewed after signing in to the admin panel at ${adminUrl}/preview/custom-page/<id>; it shows at ` +
      "/<slug> once published. Exam facts must come from official sources; never invent results, reviews or quotes. Add a menu or " +
      "footer link through the 'page' item 'site-chrome' when the user wants the new page in the navigation.",
    list: () =>
      wrap(async () => {
        const pages = await (await customPagesCollection())
          .find({}, { projection: { _id: 0, sections: 0, faqs: 0 } })
          .sort({ createdAt: -1 })
          .toArray();
        return pages.map((p) => summarize(p as CustomPage));
      }),
    get: (id) => wrap(async () => view((await find(id)).page)),
    create: (data) =>
      wrap(async () => {
        const fields = normalizeCustomPage({ status: "draft", ...data });
        const errors: string[] = [];
        const slug = customPageSlug(data.slug, fields.title, errors);
        if (errors.length) throw new SiteError(400, errors.join(" "));
        const pages = await customPagesCollection();
        if (await pages.findOne({ $or: [{ slug }, { previousSlugs: slug }] }, { projection: { _id: 1 } })) {
          throw new SiteError(409, `The URL slug "${slug}" is already used by another custom page.`);
        }
        const now = new Date().toISOString();
        const page: CustomPage = { ...fields, id: randomUUID(), slug, previousSlugs: [], createdAt: now, updatedAt: now };
        await pages.insertOne({ ...page });
        refreshSite(["/[slug]"]);
        return summarize(page);
      }),
    update: (id, changes) =>
      wrap(async () => {
        const { pages, page: existing } = await find(id);
        const fields = normalizeCustomPage(mergeUpdate(existing, changes));
        const update: Partial<CustomPage> = { ...fields, updatedAt: new Date().toISOString() };

        if (typeof changes.slug === "string" && changes.slug.trim() && changes.slug.trim() !== existing.slug) {
          const errors: string[] = [];
          const wanted = customPageSlug(changes.slug, fields.title, errors);
          if (errors.length) throw new SiteError(400, errors.join(" "));
          if (wanted !== existing.slug) {
            const taken = await pages.findOne(
              { id: { $ne: existing.id }, $or: [{ slug: wanted }, { previousSlugs: wanted }] },
              { projection: { _id: 1 } }
            );
            if (taken) throw new SiteError(409, `The URL slug "${wanted}" is already used by another custom page.`);
            const previous = (existing.previousSlugs ?? []).filter((s) => s !== wanted);
            if (!previous.includes(existing.slug)) previous.push(existing.slug);
            Object.assign(update, { slug: wanted, previousSlugs: previous });
          }
        }

        await pages.updateOne({ id: existing.id }, { $set: update });
        refreshSite(["/[slug]"]);
        const saved = await pages.findOne({ id: existing.id }, { projection: { _id: 0 } });
        if (!saved) throw new SiteError(404, "The page disappeared while saving.");
        // meta and hero merge sub-field by sub-field, which compareSaved already allows for.
        return compareSaved(saved.id, saved.title, changes, view(saved));
      }),
    remove: (id) =>
      wrap(async () => {
        const { pages, page } = await find(id);
        await pages.deleteOne({ id: page.id });
        refreshSite(["/[slug]"]);
        return summarize(page);
      }),
  };
}

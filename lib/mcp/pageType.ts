import { PageEditError, findPageDef, listPages, pageView, savePage } from "@/lib/pages/api";
import { compareSaved } from "./compare";
import { SiteError, type ContentType, type Doc } from "./types";

/* The code-built pages (lib/pages/registry.ts) as the MCP "page" content type. */

function wrap<T>(fn: () => Promise<T>): Promise<T> {
  return fn().catch((err) => {
    if (err instanceof PageEditError) throw new SiteError(err.status, err.message);
    throw err;
  });
}

function defOf(id: string) {
  const def = findPageDef(id);
  if (!def) throw new SiteError(404, `No editable page "${id}". list_items with type "page" lists them (ids and paths).`);
  return def;
}

export function pageType(): ContentType {
  return {
    key: "page",
    label: "Static pages, page templates and site-wide blocks",
    description:
      "Every page built in code — home (/), about, FAQ (/faq), free resources, how to apply, and the archive pages /blog, /topics and " +
      "/universities (their copy; the lists on them come from the database) — plus the copy shared by every page of a dynamic route " +
      "(blog post template /blog/[slug], topic hub template /topics/[slug], university template /universities/[slug]), the site-wide " +
      "chrome ('site-chrome': header menu, footer, floating WhatsApp button) and 'site-settings' (brand name, email, WhatsApp number). " +
      "list_items shows each: id, title, pagePath, pageGroup and `edited` (fields changed from the code default). get_item accepts the " +
      "id or the page's path. ALWAYS get_item first: a page's fields are its own sections (meta {title, description}, hero, faqs, ...), " +
      "and pageNotes explains each one. " +
      "update_item: send whole top-level fields; each replaces the stored value after the site checks it against the page's shape " +
      "(unknown fields and wrong types are refused with a message). Inside an object field, a sub-field left out keeps its current " +
      "value; new list items get empty values for fields they leave out. Send a field as null to restore its code default. " +
      "Text markup: **bold**, ==highlight== (the page's accent colour, e.g. the gold words of a heading) and [anchor](/path) links, " +
      "where pageNotes says a field takes them; otherwise plain text, never HTML. Tokens such as {{BRAND.whatsappUrl}}, {{BRAND.email}}, " +
      "{{BRAND.name}} are filled in on the page: keep them rather than typing the value, so one change in 'site-settings' updates every page. " +
      "Hiding: pages other than the home page, templates and site-wide blocks have pageStatus ('live' | 'hidden') and redirectTo. A hidden " +
      "page answers 404, or permanently redirects to redirectTo (a path like '/about' or a full https URL), and leaves the sitemap; " +
      "pageStatus 'live' shows it again with its copy intact. Code-built pages cannot be created or deleted (use custom_page for a new " +
      "page). A save refreshes the page on the site at once.",
    list: () =>
      wrap(async () =>
        (await listPages()).map((p) => ({
          id: p.id,
          title: p.pageTitle,
          pagePath: p.pagePath,
          pageGroup: p.pageGroup,
          ...(p.pageStatus ? { status: p.pageStatus } : {}),
          edited: p.edited,
          ...(p.updatedAt ? { updatedAt: String(p.updatedAt) } : {}),
        }))
      ),
    get: (id) => wrap(async () => (await pageView(defOf(id))) as Doc),
    update: (id, changes) =>
      wrap(async () => {
        const def = defOf(id);
        await savePage(def, changes);
        const after = (await pageView(def)) as Doc;
        return compareSaved(def.id, def.title, changes, after, true);
      }),
  };
}

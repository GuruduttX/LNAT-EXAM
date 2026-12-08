import { SITE_SETTINGS_DEF } from "./siteSettings";
import type { PageDef } from "./types";
import { SITE_CHROME_PAGE } from "@/utils/siteChrome.content";
import { HOME_PAGE } from "@/app/content";
import { ABOUT_PAGE } from "@/app/about/content";
import { FAQ_PAGE } from "@/app/faq/content";
import { FREE_RESOURCES_PAGE } from "@/app/free-resources/content";
import { HOW_TO_APPLY_PAGE } from "@/app/how-to-apply/content";
import { BLOG_INDEX_PAGE } from "@/app/blog/content";
import { BLOG_POST_TEMPLATE_PAGE } from "@/app/blog/[slug]/content";
import { TOPICS_INDEX_PAGE } from "@/app/topics/content";
import { TOPIC_TEMPLATE_PAGE } from "@/app/topics/[slug]/content";
import { UNIVERSITIES_INDEX_PAGE } from "@/app/universities/content";
import { UNIVERSITY_TEMPLATE_PAGE } from "@/app/universities/[slug]/content";

/*
  Every code-built page whose copy is editable through the /mcp connector (the
  "page" type). To make another code-built page editable:
    1. move its copy into a `defaults` object and export a PageDef next to the
       page (e.g. app/about/content.ts),
    2. render it from `await getPageContent(def)`,
    3. add the def to this list.
  Pages built from the database (blog posts, universities, topic hubs, free
  resources, FAQ entries, custom pages) are edited as their own content types.
*/

export const PAGE_DEFS: PageDef[] = [
  // Site-wide
  SITE_SETTINGS_DEF,
  SITE_CHROME_PAGE,
  // Main pages
  HOME_PAGE,
  ABOUT_PAGE,
  FAQ_PAGE,
  FREE_RESOURCES_PAGE,
  HOW_TO_APPLY_PAGE,
  // Archive pages (their lists come from the database)
  BLOG_INDEX_PAGE,
  TOPICS_INDEX_PAGE,
  UNIVERSITIES_INDEX_PAGE,
  // Templates: copy shared by every page of a dynamic route
  BLOG_POST_TEMPLATE_PAGE,
  TOPIC_TEMPLATE_PAGE,
  UNIVERSITY_TEMPLATE_PAGE,
] as unknown as PageDef[];

/** Fields the API adds around a page's content; page copy never uses these names. */
export const META_FIELDS = ["id", "pageTitle", "pageGroup", "pagePath", "pageNotes", "edited", "updatedAt", "pageStatus", "redirectTo"] as const;

if (process.env.NODE_ENV !== "production") {
  const ids = new Set<string>();
  for (const d of PAGE_DEFS) {
    if (ids.has(d.id)) throw new Error(`Duplicate page id "${d.id}" in lib/pages/registry.ts`);
    ids.add(d.id);
    const clash = Object.keys(d.defaults).filter((k) => (META_FIELDS as readonly string[]).includes(k));
    if (clash.length) throw new Error(`Page "${d.id}" uses reserved field names: ${clash.join(", ")}`);
  }
}

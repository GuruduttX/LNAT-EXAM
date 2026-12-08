import { revalidatePath } from "next/cache";

/** Route handlers that list pages; they sit outside the layout tree, so they are refreshed by name. */
const SITEMAPS = [
  "/sitemap.xml",
  "/sitemap-pages.xml",
  "/sitemap-topics.xml",
  "/sitemap-blogs.xml",
  "/sitemap-universities.xml",
  "/sitemap-resources.xml",
];

/**
 * Called after every create, update and delete made through the /mcp
 * connector, so the change shows at once instead of on the next deploy (most
 * public pages are statically rendered). Pass the paths that show the item;
 * with none, the whole site is marked stale and each page is rebuilt on its
 * next visit. Never throws: a cache hiccup must not fail a save.
 */
export function refreshSite(paths?: string[]) {
  try {
    if (paths?.length) {
      for (const p of paths) {
        const route = p.replace(/\/+$/, "") || "/";
        if (route.includes("[")) revalidatePath(route, "page");
        else revalidatePath(route);
      }
    } else {
      revalidatePath("/", "layout");
    }
    for (const s of SITEMAPS) revalidatePath(s);
  } catch (error) {
    console.error("refreshSite failed", error);
  }
}

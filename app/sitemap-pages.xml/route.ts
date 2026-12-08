import { getSiteUrl } from "@/lib/siteUrl";
import { createUrlSet, createXmlResponse } from "@/lib/sitemapXml";
import { hiddenPagePaths } from "@/lib/pages/visibility";
import { publishedCustomPagesForSitemap } from "@/lib/customPages";

/* Code-built pages (minus any hidden or redirected through the /mcp connector) and published custom pages. */
export async function GET() {
  const siteUrl = getSiteUrl();
  const hidden = await hiddenPagePaths().catch(() => new Set<string>());
  const custom = await publishedCustomPagesForSitemap().catch(() => []);

  const pages = [
    { path: "/", changefreq: "weekly" as const, priority: 1 },
    { path: "/universities", changefreq: "weekly" as const, priority: 0.9 },
    { path: "/blog", changefreq: "weekly" as const, priority: 0.9 },
    { path: "/topics", changefreq: "weekly" as const, priority: 0.8 },
    { path: "/faq", changefreq: "monthly" as const, priority: 0.7 },
    { path: "/about", changefreq: "monthly" as const, priority: 0.7 },
    { path: "/how-to-apply", changefreq: "monthly" as const, priority: 0.7 },
  ].filter((p) => !hidden.has(p.path));

  const xml = createUrlSet([
    ...pages.map((p) => ({ loc: p.path === "/" ? siteUrl : `${siteUrl}${p.path}`, changefreq: p.changefreq, priority: p.priority })),
    ...custom.map((c) => ({ loc: `${siteUrl}${c.path}`, lastmod: c.lastModified, changefreq: "monthly" as const, priority: 0.6 })),
  ]);

  return createXmlResponse(xml);
}

import type { Metadata } from "next";
import { fillTokens } from "@/lib/pages/content";
import { getSiteTokens } from "@/lib/pages/siteSettings";
import { plain } from "@/lib/pages/plain";
import { getSiteUrl } from "@/lib/siteUrl";
import { customPagePath, type CustomPage } from "@/lib/customPages";

/* What the public custom page and the admin preview both need before CustomPageView renders. */

/** The page with its site tokens ({{BRAND.whatsappUrl}}, {{BRAND.email}}, ...) filled in. */
export async function prepareCustomPage(page: CustomPage): Promise<CustomPage> {
  return fillTokens(page, await getSiteTokens());
}

/** The page's <head> metadata, in the same shape the code-built pages use. */
export function customPageMetadata(page: CustomPage): Metadata {
  const url = `${getSiteUrl()}${customPagePath(page.slug)}`;
  const title = plain(page.meta.title || page.title);
  const description = plain(page.meta.description || page.hero.subheading || page.title);
  const image = page.meta.ogImage || page.hero.image;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "LNAT Exam India", ...(image ? { images: [{ url: image }] } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
    ...(page.meta.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

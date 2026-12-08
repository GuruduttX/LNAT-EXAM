import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import CustomPageView from "@/components/custom/CustomPageView";
import { customPageMovedTo, customPagePath, getPublishedCustomPage } from "@/lib/customPages";
import { customPageMetadata, prepareCustomPage } from "@/lib/customPageRender";
import { getSiteUrl } from "@/lib/siteUrl";

/*
  Custom pages made through the /mcp connector (lib/customPages.ts), at /<slug>.
  Every fixed route folder in app/ wins over this one, and those slugs are
  refused when a page is made. Anything that is not a published custom page
  404s; a page whose slug changed redirects from its old URL.
*/
export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const custom = await getPublishedCustomPage(slug);
  if (!custom) return {};
  return customPageMetadata(await prepareCustomPage(custom));
}

export default async function CustomPageRoute({ params }: Params) {
  const { slug } = await params;
  const custom = await getPublishedCustomPage(slug);
  if (custom) return <CustomPageView page={await prepareCustomPage(custom)} siteUrl={getSiteUrl()} />;
  const movedTo = await customPageMovedTo(slug);
  if (movedTo) permanentRedirect(customPagePath(movedTo));
  notFound();
}

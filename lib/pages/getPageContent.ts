import { notFound, permanentRedirect } from "next/navigation";
import { fillTokens, mergeContent } from "./content";
import { getSiteTokens } from "./siteSettings";
import { readPageVisibility, readStoredContent } from "./store";
import type { PageDef } from "./types";
import { canHide } from "./visibility";

/**
 * A page's copy as it should render: the code defaults with the CMS edits laid
 * over them, and the {{tokens}} ({{BRAND.email}}, {{BRAND.whatsappUrl}},
 * {{currentYear}}, ...) filled in. A page hidden through the CMS stops here with a 404, or a
 * permanent redirect when it has a redirectTo.
 */
export async function getPageContent<T extends Record<string, unknown>>(def: PageDef<T>): Promise<T> {
  const [stored, tokens, visibility] = await Promise.all([
    readStoredContent(def.id),
    getSiteTokens(),
    readPageVisibility(def.id),
  ]);
  if (visibility.hidden && canHide(def)) {
    if (visibility.redirectTo) permanentRedirect(visibility.redirectTo);
    notFound();
  }
  const content = stored ? mergeContent(def.defaults, stored) : def.defaults;
  return fillTokens(content, { ...tokens, ...(def.tokens?.() ?? {}) });
}

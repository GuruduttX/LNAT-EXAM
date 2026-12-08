import { cache } from "react";
import { getSiteUrl } from "@/lib/siteUrl";
import { isPlainObject, mergeContent } from "./content";
import { readStoredContent } from "./store";
import type { PageDef } from "./types";

/*
  Site-wide {{tokens}}. Page copy never types a brand fact in: it writes
  {{BRAND.email}}, {{BRAND.whatsappUrl}}, {{BRAND.name}}, ... and the value is
  filled in when the page renders, so one change updates every page.

  The values below are the code defaults. They can be changed through the CMS
  ("page" item "site-settings"); the change reaches every {{token}} in page
  copy and custom pages. JSON-LD written in code keeps its own values.
*/

export const SITE_SETTINGS_DEFAULTS = {
  BRAND: {
    name: "LNAT Exam India",
    email: "contact@lnatexamindia.com",
    /** WhatsApp number as wa.me expects it (digits only). */
    whatsapp: "9479982443",
  },
};

export type SiteSettings = typeof SITE_SETTINGS_DEFAULTS;

export const SITE_SETTINGS_DEF: PageDef<SiteSettings> = {
  id: "site-settings",
  title: "Site settings (brand name, email, WhatsApp number)",
  group: "Site-wide",
  path: "/",
  scope: "layout",
  notes:
    "Values every page's copy refers to with {{tokens}}: {{BRAND.name}}, {{BRAND.email}}, {{BRAND.whatsapp}} (digits only, as wa.me " +
    "expects them), plus the derived {{BRAND.whatsappUrl}} (https://wa.me/<number>), {{BRAND.emailUrl}} (mailto:), {{BRAND.url}} (the " +
    "site's address) and {{currentYear}}. Changing one here updates it on every page at once. JSON-LD written in code keeps its own values.",
  defaults: SITE_SETTINGS_DEFAULTS,
};

/** Flattens an object's primitive leaves into "A.b.c" → "value". Lists of primitives also join with ", ". */
function flatten(prefix: string, value: unknown, out: Record<string, string>) {
  if (value === null || value === undefined) return;
  if (Array.isArray(value)) {
    if (value.every((v) => typeof v !== "object")) out[prefix] = value.join(", ");
    value.forEach((v, i) => flatten(`${prefix}.${i}`, v, out));
    return;
  }
  if (isPlainObject(value)) {
    for (const [k, v] of Object.entries(value)) flatten(prefix ? `${prefix}.${k}` : k, v, out);
    return;
  }
  out[prefix] = String(value);
}

/** The site settings as they stand: code values with the CMS overrides laid over them. */
export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const stored = await readStoredContent(SITE_SETTINGS_DEF.id);
  return stored ? mergeContent(SITE_SETTINGS_DEFAULTS, stored) : SITE_SETTINGS_DEFAULTS;
});

/** Every site-wide token and its value, read once per request. */
export const getSiteTokens = cache(async (): Promise<Record<string, string>> => {
  const out: Record<string, string> = {};
  const settings = await getSiteSettings();
  flatten("", settings, out);
  const whatsapp = settings.BRAND.whatsapp.replace(/\D/g, "");
  out["BRAND.whatsappUrl"] = `https://wa.me/${whatsapp}`;
  out["BRAND.emailUrl"] = `mailto:${settings.BRAND.email}`;
  out["BRAND.url"] = getSiteUrl();
  out.currentYear = String(new Date().getFullYear());
  return out;
});

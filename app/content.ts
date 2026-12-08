import type { PageDef } from "@/lib/pages/types";
import { HOME_TOP_DEFAULTS, HOME_TOP_NOTES } from "./home-content/top";
import { HOME_BOTTOM_DEFAULTS, HOME_BOTTOM_NOTES } from "./home-content/bottom";

/*
  Copy of the home page (/), editable through the CMS (the /mcp connector's
  "page" type, id "home"). app/page.tsx keeps the layout and fetches the live
  lists (featured universities, topic hubs); every word a reader sees comes from
  here. The sections' copy lives in app/home-content/top.ts (hero to mentor) and
  app/home-content/bottom.ts (exam pattern to final CTA).
*/

export const HOME_DEFAULTS = {
  meta: {
    title: "LNAT Coaching in India | LNAT Exam Preparation & Classes",
    description:
      "Expert LNAT coaching in India for Oxford, Cambridge, UCL, LSE & JGLS law admissions. Section A drills, essay feedback & full mock tests. Talk to a mentor on WhatsApp.",
  },
  /** Slugs of the published topic hubs shown in the home page's topic-hub section, in order (up to 4). */
  topicHubSlugs: ["lnat-guide", "lnat-preparation", "uk-law-universities", "law-admissions"],
  ...HOME_TOP_DEFAULTS,
  ...HOME_BOTTOM_DEFAULTS,
};

export type HomeContent = typeof HOME_DEFAULTS;

export const HOME_PAGE: PageDef<HomeContent> = {
  id: "home",
  title: "Home page",
  group: "Main pages",
  path: "/",
  notes:
    "The home page, top to bottom: meta {title, description} (search snippet and social shares); topicHubSlugs (slugs of the published " +
    "topic hubs shown in the topic-hub section, in order, up to 4; list_items type 'topic' lists them); hero; trustedUniversities; " +
    "overview; howWePrepare; freeResources; mentor; examPattern; timeline; featuredUniversities (headings only: the six cards are the " +
    "universities marked featured, type 'university'); topicHubs (headings only); whyChooseUs; faqPreview; finalCta. " +
    "Headings mark their gold/accent words with ==highlight==. The home page cannot be hidden. " +
    HOME_TOP_NOTES +
    " " +
    HOME_BOTTOM_NOTES,
  alsoRevalidate: [],
  defaults: HOME_DEFAULTS,
};

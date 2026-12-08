import type { PageDef } from "@/lib/pages/types";
import { HOME_BOTTOM_DEFAULTS } from "@/app/home-content/bottom";

/*
  Copy of the blog archive /blog, editable through the CMS (the /mcp connector's
  "page" type, id "blog"). page.tsx and the components it renders
  (components/BlogArchive/blogArchiveHero.tsx, BlogArchiveGrid.tsx,
  LatestBlogsGrid.tsx, components/TopicHub/TopicHubArchive.tsx) keep the layout,
  icons and styling; every fixed word a reader sees comes from here. The posts
  are the CMS "blog" type and the topic hubs the "topic" type; the copy every
  post page shares is ./[slug]/content.ts.
*/

export const BLOG_INDEX_DEFAULTS = {
  meta: {
    title: "LNAT Blog | Guides, Analysis, and Editorial Insights",
    description:
      "Explore LNAT guides, strategy articles, and university-focused insights organised into topic hubs for easier research and smarter preparation.",
  },
  // The CollectionPage / ItemList JSON-LD.
  schema: {
    name: "LNAT Blog",
    description:
      "An editorial index of LNAT guides, admissions strategy, and topic-hub pathways for structured research.",
    listName: "Published LNAT blog articles",
  },
  // Breadcrumb labels (shown in the hero and in the breadcrumb JSON-LD).
  breadcrumb: { home: "Home", blog: "Blog" },
  hero: {
    eyebrow: "The Knowledge Base",
    heading: "LNAT guides, university insights, and ==strategy articles== for serious applicants.",
    lead:
      "Explore preparation guides, essay strategy, admissions advice, and university explainers built to help you move from confusion to a confident LNAT plan.",
    // The three number cards. value is typed in (it is not counted from the database).
    stats: [
      {
        icon: "book-open",
        label: "Published Guides",
        value: "42",
        description: "Practical articles covering preparation, admissions, essay writing, and university research.",
      },
      {
        icon: "award",
        label: "Cornerstone Pieces",
        value: "6",
        description: "Our best starting points if you want high-context guidance before going into narrower questions.",
      },
      {
        icon: "library",
        label: "Topic Hubs",
        value: "4",
        description: "Browse broader themes like LNAT prep, universities, and law admissions to find the right next read faster.",
      },
    ],
  },
  // The paged grid of every published post, newest first.
  archive: {
    eyebrow: "Start Here",
    heading: "Start with our most important guides",
    intro:
      "If you are new to the LNAT, begin here. These articles give you the clearest overview of the exam, the admissions context, and how to structure your preparation.",
    readMoreLabel: "Read Article",
    // Shown on a card whose post has no cover image.
    imagePlaceholder: "LNAT",
    previousLabel: "Previous",
    nextLabel: "Next",
  },
  // The topic hub cards (each hub and its guides come from the database).
  topicHubs: {
    eyebrow: "Browse By Topic",
    heading: "Explore the part of the ==LNAT journey== you need most.",
    intro:
      "Some students need exam strategy, others need university research, and others need admissions planning. Use these topic pages to stay focused and discover related guides more quickly.",
    cardLabel: "Topic Hub",
    guidesLabel: "Popular Guides",
    // Shown in a hub card that has no guides yet.
    noGuides: "Guides coming soon...",
    buttonLabel: "Explore Topic",
    previousLabel: "Previous",
    nextLabel: "Next",
  },
  // The "More to read" grid of recent posts (left out when there are none).
  latest: {
    eyebrow: "More To Read",
    heading: "Recent guides and useful reads",
    intro:
      "Keep exploring with newer guides on preparation tactics, deadlines, application strategy, and university-specific questions.",
    badgeTitle: "Best used with",
    badgeText: "Topic Hubs & Resources",
    // After the post's read time in minutes, e.g. "6 min read".
    readTimeSuffix: "min read",
    // Shown instead of the date when a post has no publish date.
    noDateLabel: "Recently updated",
    readMoreLabel: "Read Article",
    imagePlaceholder: "LNAT",
  },
  // The "How to use this page" block.
  guide: {
    eyebrow: "How to Use This Page",
    heading: "Build your LNAT reading path with intention",
    text:
      "Start with a broad guide if you are learning the basics, move to a topic page if you want focused research, and then use detailed blog posts to answer the exact question you are working on.",
    items: [
      {
        icon: "compass",
        title: "Topic pages",
        description: "Use for broad themes like preparation, universities, and admissions planning.",
      },
      {
        icon: "book-open",
        title: "Detailed guides",
        description: "Use when you need a focused answer to one specific LNAT or admissions question.",
      },
      {
        icon: "sparkles",
        title: "Essential reads",
        description: "Use when you want the strongest starting point before building a shortlist or prep plan.",
      },
    ],
  },
  // The closing call-to-action band (same design as the home page's; this is /blog's own copy of it).
  finalCta: HOME_BOTTOM_DEFAULTS.finalCta,
};

export type BlogIndexContent = typeof BLOG_INDEX_DEFAULTS;

export const BLOG_INDEX_PAGE: PageDef<BlogIndexContent> = {
  id: "blog",
  title: "Blog archive page (/blog)",
  group: "Archive pages",
  path: "/blog",
  notes:
    "The fixed words around the post lists at /blog, top to bottom. NOT edited here: the posts themselves (titles, excerpts, " +
    "covers, categories, read times, dates; type 'blog') and the topic hubs (names, definitions, which guides they list; type " +
    "'topic'); the copy every post page shares is the 'blog-post-template' page. " +
    "meta {title, description} is the search snippet. schema is the JSON-LD: name/description of the CollectionPage and listName " +
    "of the list of posts. breadcrumb {home, blog} labels the hero breadcrumb (and the breadcrumb JSON-LD). " +
    "hero: eyebrow, heading (==text== marks the gold gradient words), lead, and stats[] (the number cards: icon is one of " +
    "book-open, award, library, any other shows a book; value is typed text, not counted from the database, so keep it true). " +
    "archive is the paged grid of all posts (eyebrow, heading, intro, the card link label, the placeholder word on a card without " +
    "a cover, the pagination labels); edits here change /blog only, the same grid on topic hub pages keeps its own copy. " +
    "topicHubs is the topic hub cards section (heading uses ==text== for the gold gradient words; cardLabel, guidesLabel, " +
    "noGuides when a hub has no guides yet, buttonLabel, pagination labels); the section is left out when no hub qualifies. " +
    "latest is the recent posts grid (readTimeSuffix follows the minutes, noDateLabel replaces a missing date); left out when " +
    "there are no further posts. guide is the 'How to use this page' block; guide.items[].icon is one of compass, book-open, " +
    "sparkles (any other shows a compass). finalCta is this page's own copy of the closing call-to-action band (same fields as " +
    "the home page's finalCta; editing one does not change the other). Plain text everywhere except the ==highlight== headings.",
  defaults: BLOG_INDEX_DEFAULTS,
};

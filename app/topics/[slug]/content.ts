import type { PageDef } from "@/lib/pages/types";

/*
  Copy shared by every topic hub page (/topics/[slug]), editable through the CMS
  (the /mcp connector's "page" type, id "topic-template"). Each hub's own text
  (name, keyword, definition, intro, subtopics, FAQs, CTA, image, meta) is a
  database item of type "topic" and stays there; this file holds the labels,
  headings and fallbacks every hub shows around that data.
*/

export const TOPIC_TEMPLATE_DEFAULTS = {
  meta: {
    // <title> of a /topics/... address with no published hub behind it.
    notFoundTitle: "Topic Not Found | {{BRAND.name}}",
  },
  hero: {
    // The first two breadcrumb labels; the third is the hub's name.
    breadcrumbs: { home: "Home", topics: "Topics" },
    badge: "Topic Guide",
    // {date} is filled in with the hub's last-updated date.
    updatedLabel: "Updated {date}",
    quickAnswerLabel: "Quick Answer",
    asideEyebrow: "Structured Learning Path",
    asideText:
      "Move from the core answer into focused guides, related universities, and practical next steps.",
    // Labels under the three live counts.
    statLabels: {
      posts: "Featured Guides",
      universities: "Universities",
      subtopicSections: "Subtopics",
    },
  },
  overview: {
    eyebrow: "Overview",
    guideEyebrow: "Best Way To Use This Page",
    // The numbered tips in the navy panel beside the hub's intro.
    steps: [
      "Start with the featured guides if you want the strongest introduction to this topic.",
      "Use the subtopics below to move into the exact area you want to understand better.",
      "Open related university pages when you need entity-level detail, fit, and admissions context.",
    ],
  },
  relatedUniversities: {
    eyebrow: "Related Universities",
    heading: "Compare relevant ==university guides==",
    text:
      "Use these cards to quickly scan fit, LNAT context, and ranking signals before opening the full university profile.",
    // {count} is the number of linked universities.
    countLabel: "{count} linked",
    cardBadge: "University",
    rankingLabel: "Ranking",
    lnatLabel: "LNAT",
    // Shown when a university has no ranking / LNAT requirement on file.
    missingValue: "Check profile",
    buttonLabel: "View University Page",
  },
  subtopics: {
    eyebrow: "What You'll Find Here",
    heading: "Explore this topic through ==clear sub-sections==",
    text:
      "Each subtopic works like a guided pathway, pairing focused reading with university pages so students can move from concept to action.",
    // {n} is the subtopic's number.
    badge: "Subtopic {n}",
    // Shown when a subtopic has no description.
    fallbackDescription:
      "Use the linked guides and university pages to explore this part of the topic in more detail.",
    guidesCountLabel: "Guides",
    universitiesCountLabel: "Universities",
    guidesTitle: "Related Guides",
    universitiesTitle: "University Links",
    // {minutes} is the guide's read time.
    readTime: "{minutes} min read",
    // Shown under a university with no city or country on file.
    universityFallback: "University guide",
    emptyGuides: "Detailed guides for this subtopic will appear here.",
    emptyUniversities: "University-specific links for this subtopic will appear here.",
    // Screen-reader labels of the slider buttons; {n} / {title} are the subtopic's number and title.
    previousLabel: "Show previous subtopic",
    nextLabel: "Show next subtopic",
    dotLabel: "Show subtopic {n}: {title}",
  },
  faq: {
    eyebrow: "Topic FAQ",
    heading: "Common questions about this ==LNAT topic==",
    text:
      "Short, direct answers help students and search systems understand the key decisions, definitions, and next steps connected to this topic hub.",
    readAnswer: "Read answer",
    answerLabel: "Topic Answer",
    closeLabel: "Close",
    closeAriaLabel: "Close FAQ answer",
  },
  // The "related topic pages" links (the hub's related hubs).
  relatedTopics: {
    eyebrow: "Continue Exploring",
    heading: "Related topic pages",
  },
  finalCta: {
    eyebrow: "Next Step",
    heading: "Ready to start your ==elite law journey?==",
    text:
      "You have explored the topic. Now turn that reading into a focused LNAT preparation and university admissions plan with expert guidance.",
    points: [
      { icon: "sparkles", text: "Personal next-step guidance" },
      { icon: "graduation-cap", text: "LNAT + law admissions strategy" },
      { icon: "shield-check", text: "Enquiry saved in CMS" },
    ],
    // Opens the site's enquiry form.
    enquiryLabel: "Open Enquiry Form",
    whatsappLabel: "WhatsApp Us",
    // Message pre-filled in WhatsApp when the button is tapped.
    whatsappMessage:
      "Hi, I read an LNAT topic guide and want to start my elite law admissions journey.",
    note: "Share your target universities and current prep stage.",
  },
};

export type TopicTemplateContent = typeof TOPIC_TEMPLATE_DEFAULTS;

export const TOPIC_TEMPLATE_PAGE: PageDef<TopicTemplateContent> = {
  id: "topic-template",
  title: "Topic hub template (copy shared by every hub)",
  group: "Templates",
  path: "/topics/[slug]",
  notes:
    "Copy every topic hub page shows around its own data; a change here shows on every hub. Each hub's own text (name, " +
    "primaryKeyword, topicDefinition = the 'Quick Answer', intro = the Overview text, subtopics, FAQs, its hero button, hero image, " +
    "related hubs, meta title/description and JSON-LD) is the database item of type 'topic': edit it there. Top to bottom: " +
    "meta.notFoundTitle (<title> of a missing hub). hero: breadcrumbs {home, topics} (the third crumb is the hub name), badge, " +
    "updatedLabel ({date} = the hub's last-updated date), quickAnswerLabel, asideEyebrow / asideText (caption over the hero image) and " +
    "statLabels {posts, universities, subtopicSections} (labels under the three live counts). overview: eyebrow, guideEyebrow and " +
    "steps[] (the numbered tips beside the intro; the section only shows when the hub has an intro). The featured-guides grid that " +
    "follows is the shared blog card grid and is not edited here. relatedUniversities: eyebrow, heading, text, countLabel ({count}), " +
    "cardBadge, rankingLabel, lnatLabel, missingValue, buttonLabel (the cards are the hub's linked universities, type 'university'). " +
    "subtopics: the subtopic slider's copy: eyebrow, heading, text, badge ({n}), fallbackDescription, guidesCountLabel, " +
    "universitiesCountLabel, guidesTitle, universitiesTitle, readTime ({minutes}), universityFallback, emptyGuides, emptyUniversities " +
    "and the screen-reader labels previousLabel, nextLabel, dotLabel ({n}, {title}). faq: eyebrow, heading, text, readAnswer, " +
    "answerLabel, closeLabel, closeAriaLabel (the questions are the hub's own FAQs). relatedTopics {eyebrow, heading}: shown only when " +
    "the hub lists related hubs. finalCta: eyebrow, heading, text, points[] {icon, text} (icon one of sparkles, graduation-cap, " +
    "shield-check, compass, message-circle; anything else shows sparkles), enquiryLabel (opens the enquiry form), whatsappLabel, " +
    "whatsappMessage (text pre-filled in WhatsApp) and note. The WhatsApp button's number comes from the " +
    "NEXT_PUBLIC_WHATSAPP_NUMBER setting of the server, not from site settings; without it the button is disabled and a fixed " +
    "developer hint shows instead of note. Headings mark their gold gradient words with ==text==; text paragraphs also take **bold** " +
    "and [link](/path). The single-brace placeholders ({date}, {count}, {n}, {title}, {minutes}) are filled in per hub: keep them.",
  defaults: TOPIC_TEMPLATE_DEFAULTS,
};

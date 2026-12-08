import type { PageDef } from "@/lib/pages/types";

/*
  Copy every blog post page /blog/<slug> shares, editable through the CMS (the
  /mcp connector's "page" type, id "blog-post-template"). page.tsx and
  components/blog/* keep the layout, icons and styling. Each post's own words
  (title, excerpt, body HTML, TL;DR, key takeaways, FAQs, sources, tags,
  author, category, meta) are that post in the CMS "blog" type.
*/

export const BLOG_POST_TEMPLATE_DEFAULTS = {
  meta: {
    // <title> of a /blog/<slug> address that has no published post.
    notFoundTitle: "Blog Not Found | LNAT Exam India",
  },
  // First two breadcrumb labels (shown in the hero and in the breadcrumb JSON-LD); the topic and the post title follow.
  breadcrumb: { home: "Home", blog: "Blog" },
  // Labels of the author / dates / read-time strip under the post title.
  hero: {
    authorLabel: "Written By",
    publishedLabel: "Published",
    updatedLabel: "Updated",
    readTimeLabel: "Read Time",
    // After the post's read time in minutes, e.g. "6 min".
    readTimeSuffix: "min",
    // Shown instead of the publish date when a post has none.
    noDateLabel: "Recently",
  },
  // The Quick Summary box (the post's TL;DR and key takeaways). Left out when a post has neither.
  summary: {
    heading: "Quick Summary",
    subheading: "TL;DR & Key Takeaways",
    takeawaysLabel: "Takeaways",
  },
  // Heading of the table of contents above the post body (built from the post's headings).
  toc: {
    heading: "On This Page",
  },
  // The sources box after the post body (the links are the post's sources). Left out when a post has none.
  sources: {
    heading: "Sources & References",
    note: "We use source links to support factual clarity and make this article easier to verify, compare, and cite responsibly.",
  },
  // The post's FAQ cards and answer pop-up (the questions and answers are the post's FAQs). Left out when a post has none.
  faq: {
    eyebrow: "Answer Engine Layer",
    heading: "Frequently Asked Questions",
    readAnswerLabel: "Read Answer",
    // Screen-reader label of each question card; {question} is the question.
    readAnswerAria: "Read answer to: {question}",
    answerLabel: "Answer",
    closeLabel: "Close dialog",
  },
  // The "Talk to an LNAT Mentor" form (in the sidebar on desktop, under the post title on phones).
  consultationForm: {
    eyebrow: "Academic Support",
    heading: "Talk to an LNAT Mentor",
    text: "Get expert support for LNAT preparation and UK law admissions. Speak with our mentors for personalized guidance.",
    nameLabel: "Full Name",
    namePlaceholder: "Enter your name",
    phoneLabel: "Phone Number",
    phonePlaceholder: "Enter your phone number",
    submitLabel: "Book Consultation",
    submittingLabel: "Submitting...",
    footnote: "Our mentors will contact you shortly.",
  },
  sidebar: {
    // The dark "Trust + Freshness" card.
    trust: {
      eyebrow: "Trust + Freshness",
      text: "Reviewed for clarity, updated for current LNAT-related guidance, and connected to the wider topic hub structure for easier research.",
      lastReviewedLabel: "Last reviewed",
      // Shown instead of the date when a post has no dates.
      noDateLabel: "Recently",
      categoryLabel: "Category",
    },
    // The free resource card.
    resource: {
      heading: "Free Admissions Checklist",
      text: "Use a structured downloadable resource alongside this article when you start planning deadlines, prep blocks, and university choices.",
      linkLabel: "Explore Resources",
      linkHref: "/free-resources",
    },
    // The link to the post's topic hub (/topics/<the post's topic>); fallbackHref is used when a post has no topic.
    topicLink: {
      title: "Continue in the topic hub",
      text: "Broader context and related articles",
      fallbackHref: "/topics",
    },
  },
};

export type BlogPostTemplateContent = typeof BLOG_POST_TEMPLATE_DEFAULTS;

export const BLOG_POST_TEMPLATE_PAGE: PageDef<BlogPostTemplateContent> = {
  id: "blog-post-template",
  title: "Blog post template (copy shared by every post)",
  group: "Templates",
  path: "/blog/[slug]",
  notes:
    "The fixed words every blog post page (/blog/<slug>) shows: this copy appears on EVERY post, so a save changes all of them at " +
    "once. NOT edited here: a post's own title, excerpt, body HTML, TL;DR, key takeaways, FAQs, sources, tags, author, category, " +
    "dates, read time, images and meta; those are that post in the 'blog' type. " +
    "meta.notFoundTitle is the <title> of a /blog/<slug> address with no published post. breadcrumb {home, blog} are the first two " +
    "breadcrumb labels (the post's topic and title follow). hero labels the author / published / updated / read-time strip " +
    "(readTimeSuffix follows the minutes; noDateLabel replaces a missing publish date). summary heads the Quick Summary box " +
    "(subheading, takeawaysLabel). toc.heading heads the table of contents. sources heads the sources box (note is the line above " +
    "the links). faq is the FAQ cards' eyebrow, heading, card link label, the answer pop-up's label and close-button label; in " +
    "readAnswerAria (screen readers only) {question} is replaced by the question. consultationForm is the mentor call-back form " +
    "(sidebar on desktop, under the title on phones): heading, text, field labels and placeholders, button labels, footnote. " +
    "sidebar.trust is the dark 'Trust + Freshness' card (lastReviewedLabel shows the post's last update date, noDateLabel when it " +
    "has none, categoryLabel the post's category); sidebar.resource is the free resource card (linkHref is a site path); " +
    "sidebar.topicLink is the link to the post's topic hub (fallbackHref when a post has no topic). Plain text throughout; " +
    "there is no related-posts block on this template.",
  defaults: BLOG_POST_TEMPLATE_DEFAULTS,
};

import type { PageDef } from "@/lib/pages/types";

/*
  Copy of /free-resources, editable through the CMS (the /mcp connector's "page"
  type, id "free-resources"). The resource cards themselves (title, category,
  description, file) come from the database (connector type "resource"); this
  file holds the static copy around them. app/free-resources/page.tsx and
  components/free-resources/* keep the layout, icons, animation and logic.
*/

export const FREE_RESOURCES_DEFAULTS = {
  meta: {
    title: "Free LNAT Resources: Practice Papers, Guides & Sample Essays",
    description:
      "Free LNAT preparation resources for Indian students — official practice papers, study guides, sample essays and a reading list.",
  },
  // JSON-LD only (not shown on the page): the CollectionPage entry and the name of the resource ItemList.
  schema: {
    pageName: "Free LNAT Resources for Indian Students",
    pageDescription:
      "Free LNAT preparation resources for Indian students, including official practice links, study guides, sample essays and downloadable PDFs.",
    listName: "Published free LNAT resources",
  },
  hero: {
    // The breadcrumb line (also the breadcrumb JSON-LD).
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Free Resources",
    eyebrow: "Free LNAT Resources",
    // The H1 is two parts: titleLead, a line break on large screens, then titleHighlight in the gold gradient.
    titleLead: "Free LNAT Resources for",
    titleHighlight: "Indian Students",
    lead:
      "Start preparing for free with official LNAT practice papers and sample essays from lnat.ac.uk, plus our own free guides, essay structure template and reading-list support.",
    pills: [
      { icon: "file-text", label: "Official practice links" },
      { icon: "check-circle", label: "Free downloadable guides" },
    ],
    // The floating "featured guide" card on the right (large screens only). Decorative: it does not link anywhere.
    featuredEyebrow: "Featured Guide",
    featuredTitle: "Essay Structure Template",
    featuredText:
      "A practical framework for writing clear, timed Section B arguments without copying sample essays.",
    featuredFormat: "PDF Download",
    featuredBadge: "Free PDF",
  },
  official: {
    // Left card: official LNAT practice.
    eyebrow: "Official LNAT practice",
    heading: "Start with official material",
    items: [
      "Official practice papers: full Section A practice from the LNAT Consortium.",
      "Sample Section B essays: official prompts and example responses.",
      "Familiarisation tour: the real Pearson VUE interface.",
    ],
    linkLabel: "Visit official LNAT practice materials",
    linkHref: "https://lnat.ac.uk/",
    note: "Always start with official material and link to lnat.ac.uk. We do not republish copyrighted LNAT papers.",
    // Right card: the first five published resources from the database.
    guidesEyebrow: "LNAT Exam India guides",
    guidesHeading: "Use free guides with a plan",
    accessLabel: "Access",
    emptyText: "Published resources from the CMS will appear here once they are available.",
    libraryLinkLabel: "Browse the full resource library",
  },
  library: {
    eyebrow: "Library Directory",
    heading: "Browse by strategic ==category==",
    // The first filter tab (shows every resource); the other tabs are the resources' categories.
    allLabel: "All",
    formatLabel: "Format",
    // Shown when a resource has no file format / no file size.
    formatFallback: "PDF",
    sizeFallback: "PDF",
    accessLabel: "Access",
  },
  // The pop-up that asks for name, email and phone before a resource downloads. In title, {title} is the resource's title.
  leadModal: {
    eyebrow: "Secure Access",
    title: "Unlock {title}",
    text: "Provide your details to receive instant access to this curated resource directly to your inbox.",
    nameLabel: "Full Name *",
    namePlaceholder: "e.g. John Doe",
    emailLabel: "Email Address *",
    emailPlaceholder: "john@example.com",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+91 XXXXX XXXXX",
    submitLabel: "Request Access",
    submittingLabel: "Preparing Download...",
    downloadError: "Unable to prepare the download. Please try again.",
    unavailableError: "This resource file is currently unavailable.",
    note: "Your information is securely encrypted.",
  },
  faqSection: {
    eyebrow: "Resources FAQ",
    heading: "Frequently asked questions about",
    highlightedHeading: "LNAT resources",
  },
  faqs: [
    {
      question: "Are there free LNAT practice papers?",
      answer:
        "Yes. The official LNAT website provides free practice papers for Section A and sample essays for Section B. These are the most accurate practice available.",
    },
    {
      question: "Where can I find official LNAT practice?",
      answer:
        "On the official LNAT website, lnat.ac.uk. We link to it rather than hosting copyrighted papers ourselves.",
    },
    {
      question: "How many official practice tests are there?",
      answer:
        "A limited number of official Section A papers plus sample essay prompts. Use them carefully and supplement with full-length mocks.",
    },
    {
      question: "Are the free resources enough to prepare?",
      answer:
        "They are a strong foundation, especially for Section A. Many students add coaching for marked essay feedback and structured mocks, which are hard to self-assess.",
    },
    {
      question: "What is the best free way to improve Section A?",
      answer:
        "Do official papers under timed conditions, review every wrong answer, and read argumentative articles daily to build speed and comprehension.",
    },
    {
      question: "How do I practise the essay for free?",
      answer:
        "Write timed 40-minute essays on official or self-set prompts, then critique structure: clear position, counter-argument and genuine conclusion.",
    },
    {
      question: "Are there free LNAT mock tests?",
      answer:
        "Official papers are the best free timed practice. If we offer a free diagnostic mock, it will be listed in the resource library.",
    },
    {
      question: "What books help with the LNAT?",
      answer:
        "Books on critical thinking and argument can help, but timed past-paper practice matters most. Avoid memorising tricks; build genuine reasoning.",
    },
    {
      question: "What should I read to prepare?",
      answer:
        "Quality opinion and long-form journalism, including editorials, essays and analysis, helps build the comprehension and reasoning the test rewards.",
    },
    {
      question: "Is the official familiarisation test free?",
      answer:
        "Yes. The official site lets you experience the test interface so the real Pearson VUE format feels familiar on test day.",
    },
    {
      question: "Can I reuse practice papers?",
      answer:
        "You can revisit them, but their value drops once you know the answers. Treat your first timed attempt as the true benchmark.",
    },
    {
      question: "Do free resources cover JGLS preparation?",
      answer:
        "Yes. Since JGLS uses Section A only, official Section A practice is ideal for India-route applicants.",
    },
    {
      question: "How current are these resources?",
      answer:
        "We update our guides each cycle and link to the official site for rules and dates, which is always the primary source.",
    },
    {
      question: "Are paid resources necessary?",
      answer:
        "Not to start. Begin with free official practice; add paid coaching or mocks when you want feedback, structure or a higher target score.",
    },
    {
      question: "How do I use a sample essay?",
      answer:
        "Read it for structure and argument, not to copy. Then write your own on the same prompt under time and compare your reasoning.",
    },
    {
      question: "How many essays should I practise?",
      answer:
        "Several timed essays with feedback are more valuable than many unreviewed ones. Quality of review beats quantity.",
    },
    {
      question: "Do you offer a free study plan?",
      answer:
        "Our blog study-plan content gives a week-by-week structure you can follow for free when published.",
    },
    {
      question: "Can I get free LNAT updates?",
      answer:
        "Follow our blog and the official LNAT site. We post India-specific deadline and process updates each cycle.",
    },
    {
      question: "Are these resources suitable for beginners?",
      answer:
        "Yes. Start with the complete LNAT guide, then official practice, then build toward timed mocks.",
    },
    {
      question: "What is the single most useful free resource?",
      answer:
        "The official practice papers, used under real timing. Nothing mirrors the test better.",
    },
  ],
};

export type FreeResourcesContent = typeof FREE_RESOURCES_DEFAULTS;

export const FREE_RESOURCES_PAGE: PageDef<FreeResourcesContent> = {
  id: "free-resources",
  title: "Free resources page",
  group: "Main pages",
  path: "/free-resources",
  notes:
    "The /free-resources page, top to bottom. NOT edited here: the resource cards and the five guides listed in the official " +
    "section (title, category, short description, icon, file, published status) are the database's 'resource' items (list_items " +
    "type 'resource'); the filter tabs after the first are those resources' categories. " +
    "meta {title, description}: the <title> and search snippet. schema: JSON-LD only, never shown (pageName / pageDescription of " +
    "the CollectionPage, listName of the resource ItemList). hero: breadcrumbHome / breadcrumbCurrent (breadcrumb line and " +
    "breadcrumb JSON-LD), eyebrow, titleLead + titleHighlight (the H1: titleHighlight is the gold gradient part after a line " +
    "break), lead, pills[] {icon, label} (icon: file-text or check-circle; anything else shows file-text), and the decorative " +
    "featured-guide card featuredEyebrow, featuredTitle, featuredText, featuredFormat, featuredBadge (it links nowhere). " +
    "official: the two cards under the hero — left: eyebrow, heading, items[] (the three official-practice lines), linkLabel + " +
    "linkHref (opens in a new tab), note; right: guidesEyebrow, guidesHeading, accessLabel (the pill on each guide), emptyText " +
    "(shown when no resource is published), libraryLinkLabel (jumps to the library below). library: the filterable resource " +
    "grid — eyebrow, heading (==text== is the gold gradient word), allLabel (first filter tab), formatLabel, formatFallback / " +
    "sizeFallback (shown when a resource has no file format / size), accessLabel (card button). leadModal: the pop-up that " +
    "collects name, email and phone (sent as a 'resource-download' enquiry) before the file downloads — eyebrow, title ({title} " +
    "is replaced by the resource's title), text, the field labels and placeholders, submitLabel / submittingLabel, the two error " +
    "messages (downloadError, unavailableError) and note. faqSection {eyebrow, heading, highlightedHeading (the gold part)} heads " +
    "the FAQ block; faqs[] {question, answer} are the FAQ cards and also the FAQPage JSON-LD (plain text only, no markup). " +
    "Markup: library.heading takes ==text==; hero.lead, hero.featuredText, official.items[], official.note, official.emptyText " +
    "and leadModal.text accept **bold** and [link](/path). Everything else is plain text.",
  defaults: FREE_RESOURCES_DEFAULTS,
};

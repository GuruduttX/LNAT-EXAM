import type { PageDef } from "@/lib/pages/types";

/*
  Copy of /topics (the topic-hub archive), editable through the CMS (the /mcp
  connector's "page" type, id "topics"). app/topics/page.tsx keeps the layout and
  fetches the published topic hubs; every word a reader sees around that list
  comes from here. The hubs themselves (name, keyword, definition, subtopics, ...)
  are database items of type "topic".
*/

export const TOPICS_INDEX_DEFAULTS = {
  meta: {
    title: "LNAT Topics: Format, Sections, Scoring, Universities & Prep",
    description:
      "Every LNAT topic in one place — format, Section A, Section B, scoring, registration, deadlines, universities and India/JGLS.",
  },
  // CollectionPage JSON-LD (search engines only). name is normally the hero heading without markup.
  schema: {
    name: "LNAT Topics: Everything About the Exam, in One Place",
    description:
      "This hub maps every LNAT topic: the exam format and sections, scoring, registration and deadlines, universities that use it, the India/JGLS route, and how to prepare.",
    hubListName: "Published LNAT Topic Hubs",
  },
  hero: {
    // Breadcrumb labels (also used in the breadcrumb JSON-LD).
    breadcrumbs: { home: "Home", current: "Topics" },
    eyebrow: "LNAT Knowledge Map",
    heading: "LNAT Topics: Everything About the ==Exam, in One Place==",
    lead:
      "This hub maps every LNAT topic: the exam format and sections, scoring, registration and deadlines, the universities that use it, the India/JGLS route, and how to prepare. Each path links to a complete guide.",
    quickAnswerTitle: "Quick answer",
    quickAnswer:
      "Use this page to move from overview to detail: format, Section A, Section B, scoring, registration, universities, India/JGLS and preparation are organised into linked topic paths.",
    asideEyebrow: "Browse With Context",
    asideHeading: "Build a focused reading path before you start preparation.",
    asideText:
      "Pick the area you need now, then use the connected guide pages to go deeper without losing the wider admissions context.",
    // Labels under the three live counts (worked out from the published hubs).
    statLabels: {
      hubs: "Published Hubs",
      subtopics: "Focused Subtopics",
      content: "Linked Entries",
    },
  },
  knowledgeMap: {
    eyebrow: "Guided Topic Map",
    heading: "Move through the LNAT in a ==logical order==",
    text:
      "Use this page as your starting map: understand the exam, organise registration, connect it to universities, then build your practice plan.",
    startTitle: "Start here",
    startText:
      "Want a guided path through these topics for your target university? Use the CTA below to talk to a mentor on WhatsApp.",
    groups: [
      {
        title: "Core exam topics",
        description: "Understand what the LNAT tests before moving into practice.",
        icon: "book-open-check",
        links: [
          { label: "What is the LNAT", note: "format, purpose, who needs it", href: "/what-is-lnat" },
          { label: "Section A", note: "42 MCQs in 95 minutes", href: "/topics/lnat-section-a" },
          { label: "Section B", note: "the 40-minute essay", href: "/topics/lnat-section-b" },
          { label: "Scoring", note: "the score out of 42 and what is competitive", href: "/topics/lnat-score" },
        ],
      },
      {
        title: "Registration & logistics",
        description: "Plan booking, deadlines, fees and Indian test-centre choices.",
        icon: "calendar-clock",
        links: [
          { label: "Registration", note: "booking via Pearson VUE", href: "/lnat-registration" },
          { label: "Dates & deadlines", note: "the current cycle", href: "/lnat-dates" },
          { label: "Fees & centres in India", note: "costs and test-centre planning", href: "/topics/lnat-india" },
        ],
      },
      {
        title: "Universities & admissions",
        description: "Connect the exam to your UCAS and JGLS application choices.",
        icon: "graduation-cap",
        links: [
          { label: "LNAT universities", note: "the full list", href: "/universities" },
          { label: "How to apply", note: "UK & JGLS process from India", href: "/how-to-apply" },
        ],
      },
      {
        title: "Preparation",
        description: "Build a practical study route from plan to timed practice.",
        icon: "file-text",
        links: [
          { label: "Study plan", note: "how to structure preparation", href: "/topics/lnat-preparation" },
          { label: "Practice papers & free resources", note: "downloadable preparation tools", href: "/free-resources" },
          { label: "Common mistakes", note: "what to avoid while preparing", href: "/topics/lnat-mistakes" },
        ],
      },
    ],
  },
  archive: {
    eyebrow: "Choose Your Starting Point",
    heading: "Browse every published ==topic hub==",
    text:
      "Pick the broad question you are working on, then use the connected guides and subtopics to build a more focused research path.",
    // Small label at the top of every hub card.
    cardLabel: "Topic Hub",
    // Labels under each card's three counts.
    statLabels: { guides: "Guides", universities: "Universities", subtopics: "Subtopics" },
    subtopicsTitle: "Explore Within This Hub",
    // Shown on a card whose hub has no subtopics.
    noSubtopics: "Open the hub to explore its connected guidance and university profiles.",
    buttonLabel: "Explore Hub",
    // Shown instead of the cards when no hub is published.
    empty: "Topic hubs will appear here once they are published.",
  },
  faq: {
    eyebrow: "LNAT Overview FAQ",
    // The heading is `heading` followed by `highlightedHeading` in gold.
    heading: "Frequently asked questions about",
    highlightedHeading: "LNAT topics",
    items: [
      {
        question: "What does the LNAT involve?",
        answer:
          "Two parts in 2h15m: Section A has 42 multiple-choice questions in 95 minutes and is scored out of 42; Section B is one essay in 40 minutes. It measures reasoning and writing, not legal knowledge.",
      },
      {
        question: "What skills does the LNAT test?",
        answer:
          "Reading comprehension, deductive and inductive reasoning, the ability to identify assumptions and conclusions, and clear written argument.",
      },
      {
        question: "Is the LNAT an aptitude or knowledge test?",
        answer:
          "An aptitude test. There is no syllabus of legal content; it assesses how you think and argue, which is why preparation focuses on technique.",
      },
      {
        question: "How is Section A structured?",
        answer:
          "Twelve argumentative passages with 42 multiple-choice questions in total, to be answered in 95 minutes. Each question tests your understanding of the passage's reasoning.",
      },
      {
        question: "How does Section B work?",
        answer:
          "You choose one of three essay prompts and write a response in 40 minutes. It is not auto-scored; universities receive it and some assess it directly.",
      },
      {
        question: "How is the LNAT scored?",
        answer:
          "Only Section A produces a number: your score out of 42. Section B is qualitative and read by universities that use it, such as Oxford.",
      },
      {
        question: "What is a competitive LNAT score?",
        answer:
          "Roughly 25+ is competitive generally; the most selective universities see offer averages near 29-31. There is no official pass mark.",
      },
      {
        question: "When can I take the LNAT?",
        answer:
          "Testing runs from 1 September to 31 July each cycle, with registration opening 1 August beforehand. Your deadline depends on your universities.",
      },
      {
        question: "How do I register for the LNAT?",
        answer:
          "Create an account on the Pearson VUE LNAT system, link your UCAS Personal ID, book a slot at a test centre and pay the fee.",
      },
      {
        question: "How much does the LNAT cost?",
        answer: "GBP 75 at UK/EU centres and GBP 120 elsewhere, including India. The fee is paid in GBP.",
      },
      {
        question: "Can I take the LNAT more than once a year?",
        answer: "No. One sitting per admissions cycle, and only the first attempt counts.",
      },
      {
        question: "Which universities require the LNAT?",
        answer:
          "Nine UK universities: Oxford, Cambridge, UCL, LSE, KCL, Durham, Bristol, Glasgow and SOAS, plus IE University, NUS, SUSS and JGLS internationally.",
      },
      {
        question: "Is the LNAT used in India?",
        answer:
          "Yes. JGLS requires the LNAT-UK, Section A only, and Indian students applying to the UK have always needed it for LNAT universities.",
      },
      {
        question: "Where can Indian students take the LNAT?",
        answer: "At 40+ Pearson VUE centres across major Indian cities; you choose your centre when booking.",
      },
      {
        question: "Do all universities use the Section B essay?",
        answer: "No. Oxford reads and marks it; others use it variably or rely on Section A. JGLS uses only Section A.",
      },
      {
        question: "How long should I prepare?",
        answer: "Typically 6-12 weeks of timed practice, started earlier for Oxbridge.",
      },
      {
        question: "Are official practice materials available?",
        answer: "Yes. The LNAT website provides practice papers and sample essays; use them with full-length mocks.",
      },
      {
        question: "How do I get my LNAT results?",
        answer:
          "Universities receive results automatically, usually within about 24 hours of your test. Candidates can access their own results at set points in the year.",
      },
      {
        question: "Does the LNAT replace A-levels or grades?",
        answer:
          "No. It sits alongside your academic qualifications, personal statement and, where used, interview. It is one part of the application.",
      },
      {
        question: "Where do I go deeper on each topic?",
        answer:
          "Open the linked guides above for full detail on each section, scoring, registration, deadlines and your target universities.",
      },
    ],
  },
  cta: {
    eyebrow: "Admissions Guidance",
    heading: "Turn your reading path into a focused LNAT plan",
    text:
      "Not sure which topic to begin with or how to connect your LNAT preparation with university shortlisting? Share your goals and request structured admissions guidance.",
    points: [
      { icon: "compass", text: "Clarify your next preparation step" },
      { icon: "shield-check", text: "Request admissions support" },
    ],
    // The button opens the site's enquiry form.
    buttonLabel: "Request Guidance",
    note: "Tell us your target universities and current preparation stage.",
  },
};

export type TopicsIndexContent = typeof TOPICS_INDEX_DEFAULTS;

export const TOPICS_INDEX_PAGE: PageDef<TopicsIndexContent> = {
  id: "topics",
  title: "Topic hubs archive page (/topics)",
  group: "Archive pages",
  path: "/topics",
  notes:
    "The /topics archive, top to bottom. meta {title, description} is the search snippet. schema {name, description, hubListName} is " +
    "the CollectionPage / ItemList JSON-LD only (keep schema.name in step with hero.heading). hero: breadcrumbs {home, current} (also " +
    "the breadcrumb JSON-LD), eyebrow, heading (==text== = gold gradient words), lead, quickAnswerTitle / quickAnswer (the white box), " +
    "asideEyebrow / asideHeading / asideText (the navy panel) and statLabels {hubs, subtopics, content}: the labels under the three " +
    "counts, which are worked out from the published hubs and cannot be typed. knowledgeMap: eyebrow, heading (==gold==), text, " +
    "startTitle / startText (the 'Start here' box) and groups[] {title, description, icon, links[] {label, note, href}}; group icon is " +
    "one of book-open-check, calendar-clock, graduation-cap, file-text, compass, map-pinned (anything else shows book-open-check). " +
    "archive: the hub-card grid's copy: eyebrow, heading (==gold==), text, cardLabel, statLabels {guides, universities, subtopics}, " +
    "subtopicsTitle, noSubtopics (card of a hub with no subtopics), buttonLabel and empty (shown when no hub is published). The cards " +
    "themselves (hub name, keyword, definition, subtopics, counts, order) are the database topic hubs: edit them as type 'topic'. " +
    "faq: eyebrow, heading + highlightedHeading (the gold end of the heading, a separate field), items[] {question, answer} in plain " +
    "text (also the FAQPage JSON-LD). cta: the closing panel: eyebrow, heading, text, points[] {icon, text} (icon one of compass, " +
    "shield-check, sparkles, graduation-cap; anything else shows compass), buttonLabel (opens the enquiry form) and note. Paragraphs " +
    "(lead, quickAnswer, asideText, text fields, startText) also take **bold** and [link](/path). Exam facts in the FAQ (dates, fees, " +
    "question counts, universities) must stay factual: never guess them.",
  defaults: TOPICS_INDEX_DEFAULTS,
};

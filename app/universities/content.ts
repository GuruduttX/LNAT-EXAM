import type { PageDef } from "@/lib/pages/types";

/*
  Copy of the universities archive (/universities), editable through the CMS (the
  /mcp connector's "page" type, id "universities"). app/universities/page.tsx and
  the components in components/universities/ (ArchiveHero, ArchiveClient,
  UniversityCard, NextStepCTA) keep the layout, icons and animation; every fixed
  word a reader sees comes from here. The university cards, the country filters and
  the counts come from the database (connector type "university").
*/

export const UNIVERSITIES_INDEX_DEFAULTS = {
  meta: {
    title: "LNAT Universities 2027: Full List of UK Unis + JGLS (India)",
    description:
      "Every university that requires the LNAT — Oxford, Cambridge, UCL, LSE, KCL, Durham, Bristol, Glasgow, SOAS and JGLS — with scores and guides.",
  },
  // Name of the ItemList in the page's JSON-LD (the list of published university profiles).
  schema: {
    itemListName: "Published LNAT University Profiles",
  },
  hero: {
    // Labels of the breadcrumb trail (also used in the breadcrumb JSON-LD).
    breadcrumbs: {
      home: "Home",
      current: "Universities",
    },
    eyebrow: "LNAT University Directory",
    // The h1 is two lines: titleLead, a line break, then titleHighlight in the gold gradient.
    titleLead: "LNAT Universities:",
    titleHighlight: "The Complete List for 2027 Entry",
    answerTitle: "What are LNAT Universities?",
    answer:
      "Nine UK universities require the LNAT for undergraduate law — Oxford, Cambridge, UCL, LSE, King's College London, Durham, Bristol, Glasgow and SOAS. Internationally, IE University (Spain), NUS and SUSS (Singapore) and, in India, Jindal Global Law School (JGLS) also use it.",
    bullets: [
      "Compare institutions by LNAT requirement and ranking",
      "Filter globally recognized law schools by country",
      "Shortlist universities that align with your admissions profile",
    ],
    // The three number cards. {count} in value is filled in from the database: the number of
    // published universities (total), of those whose LNAT requirement is "Required" (required),
    // and of distinct countries (countries).
    stats: {
      total: {
        value: "{count}+",
        label: "Recognized Law Schools",
        text: "LNAT is accepted by elite institutions globally, giving Indian students a distinct competitive edge.",
      },
      required: {
        value: "{count}",
        label: "LNAT Required",
        text: "Institutions where the test is a core admission criterion.",
      },
      countries: {
        value: "{count}",
        label: "Global Reach",
        text: "Countries represented in the official LNAT network.",
      },
    },
  },
  shortlist: {
    eyebrow: "University Research",
    heading: "Find the right ==LNAT universities== for your shortlist",
    paragraphs: [
      "Explore universities that use the LNAT, compare where they are located, and understand which ones may suit your academic goals, city preferences, and application strategy.",
      "Each university page goes deeper into admissions context, law school reputation, city life, and the kind of student who may fit best there.",
    ],
    cardEyebrow: "How To Shortlist",
    steps: [
      "Decide which countries and cities you would genuinely be happy living in.",
      "Compare LNAT requirement, rankings, and overall law-school reputation.",
      "Open the full guide for the universities that feel strongest for your goals and budget.",
    ],
  },
  directory: {
    eyebrow: "Directory",
    heading: "The complete list of ==LNAT universities==",
    intro:
      "The LNAT is required by a fixed group of universities under the LNAT Consortium and delivered by Pearson VUE. Each uses your score differently — some read the Section B essay, others use only Section A — so your strategy should follow your shortlist.",
    searchLabel: "Search universities",
    searchPlaceholder: "Oxford, London, Bristol...",
    // First filter button (shows every university); the other buttons are the countries of the published universities.
    allRegionsLabel: "All",
    emptyTitle: "No universities match your filters.",
    emptyText: "Try adjusting your search term or selecting a different geographic region.",
    clearLabel: "Clear search and filters",
    // Fixed labels on every university card. {requirement}, {year} and {name} are filled in per university.
    card: {
      requirementLabel: "LNAT {requirement}",
      eyebrow: "University Guide",
      establishedLabel: "Est. {year}",
      fallbackDescription: "Explore admissions strategy, city life, rankings, and LNAT guidance for {name}.",
      lawRankingLabel: "Law Ranking",
      lawRankingFallback: "Top law school",
      locationLabel: "Location",
      linkLabel: "View full profile",
    },
  },
  featured: {
    eyebrow: "Featured Universities",
    heading: "Good places to begin your ==research==",
    text: "Start with these universities if you want a clear sense of how different law schools compare on reputation, location, and admissions fit.",
    // {name} is filled in per university; shown when a university has no excerpt or short description.
    fallbackDescription: "Explore the admissions, student-life, and law-school profile for {name}.",
    rankingLabel: "Global Ranking",
    statusLabel: "LNAT Status",
    linkLabel: "View full university guide",
  },
  scores: {
    eyebrow: "Scores And Shortlisting",
    heading: "What score do these ==universities expect?==",
    text: "There is no universal pass mark. A Section A score of 25+ out of 42 is broadly competitive; the most selective, Oxford and Cambridge, see shortlisted and offer-holder averages near 29-31. Treat all figures as indicative, not official cut-offs.",
    // icon is one of: globe, graduation-cap, compass, check-circle (anything else shows the globe).
    cards: [
      {
        icon: "globe",
        title: "Oxbridge",
        description:
          "Aim for a top Section A score and a strong essay. Oxford and Cambridge also sit inside the earliest UCAS deadline window in mid-October.",
      },
      {
        icon: "graduation-cap",
        title: "London Universities",
        description:
          "UCL, LSE and King's College London tend to weight Section A heavily and often expect applicants to test earlier in the cycle.",
      },
      {
        icon: "compass",
        title: "Durham, Bristol, Glasgow And SOAS",
        description:
          "These universities assess LNAT performance alongside grades, personal statement strength and the wider application context.",
      },
      {
        icon: "check-circle",
        title: "India: JGLS",
        description:
          "JGLS assesses only Section A, so Indian applicants can prioritise multiple-choice preparation instead of essay-heavy LNAT strategy.",
      },
    ],
    noteEyebrow: "Next Step",
    note: "Explore each university's guide above for its requirement, target score, deadlines and how it assesses applicants, written specifically for Indian students.",
  },
  // Headings of the FAQ section; the heading is followed by highlightedHeading in the gold gradient.
  faqSection: {
    eyebrow: "FAQ",
    heading: "Common questions when comparing",
    highlightedHeading: "LNAT universities",
  },
  // The FAQ cards (question opens a popup with the answer); also the page's FAQPage JSON-LD. Plain text only.
  faqs: [
    {
      question: "Which universities require the LNAT?",
      answer:
        "Nine UK universities: Oxford, Cambridge, UCL, LSE, King's College London, Durham, Bristol, Glasgow and SOAS. Internationally, IE University (Spain), NUS and SUSS (Singapore) and Jindal Global Law School (India) also require it.",
    },
    {
      question: "How many universities use the LNAT?",
      answer:
        "Currently nine in the UK, plus a handful internationally. The list changes occasionally as universities join or leave the consortium, so confirm for your entry year.",
    },
    {
      question: "Is the LNAT only for UK universities?",
      answer:
        "No. Beyond the nine UK universities, IE University in Spain, NUS and SUSS in Singapore, and JGLS in India use the LNAT. JGLS is the only Indian member of the LNAT Consortium.",
    },
    {
      question: "Do all Russell Group universities require the LNAT?",
      answer:
        "No. Only some Russell Group law schools use the LNAT. Many top UK law courses do not require it at all, so always check each university individually.",
    },
    {
      question: "Which universities stopped using the LNAT?",
      answer:
        "The University of Nottingham stopped requiring the LNAT from 2022 entry. Requirements can change, so verify the current list on the official LNAT website before applying.",
    },
    {
      question: "Does Oxford require the LNAT?",
      answer:
        "Yes, for the BA in Jurisprudence and Law with Law Studies in Europe, including overseas and Indian applicants. Oxford uses both Section A and the Section B essay.",
    },
    {
      question: "Does Cambridge require the LNAT?",
      answer:
        "Yes. Cambridge introduced the LNAT for 2022 entry, replacing its earlier Cambridge Law Test, and uses both sections in assessment.",
    },
    {
      question: "Does UCL require the LNAT?",
      answer:
        "Yes. UCL requires the LNAT and applies a benchmark score approach, considering it alongside your academic record and personal statement.",
    },
    {
      question: "Does LSE require the LNAT?",
      answer:
        "Yes. LSE requires the LNAT and relies mainly on the Section A multiple-choice score; it typically asks applicants to sit the test earlier than some other universities.",
    },
    {
      question: "Does King's College London require the LNAT?",
      answer:
        "Yes. KCL requires the LNAT for its law programmes and, like other London universities, asks applicants to sit it relatively early in the cycle.",
    },
    {
      question: "Which universities use the Section B essay?",
      answer:
        "Oxford reads and centrally marks the essay; Bristol weights it at around 40%. Several others consider it variably, while some rely mainly on Section A. Check each university for your year.",
    },
    {
      question: "What LNAT score do top universities want?",
      answer:
        "There is no fixed cut-off anywhere. A score of 25+ is broadly competitive; Oxford and Cambridge see shortlisted or offer averages near 29-31. Set your target against your specific universities.",
    },
    {
      question: "Which LNAT university is easiest to get into?",
      answer:
        "No university publishes a cut-off, so none is officially easiest. Competitiveness depends on the course, the year and the whole application, not the LNAT alone.",
    },
    {
      question: "Can I use one LNAT score for several universities?",
      answer:
        "Yes. You sit the LNAT once per cycle and your results are sent automatically to all the LNAT universities among your UCAS choices. You do not take it separately for each.",
    },
    {
      question: "Do universities see which other universities I applied to?",
      answer:
        "No. Universities receive your LNAT results, but UCAS does not show them the other course choices on your application, so each assesses you independently.",
    },
    {
      question: "How long is an LNAT score valid?",
      answer:
        "Your LNAT result is used for the admissions cycle in which you take it. If you apply again in a later cycle, you generally need to sit the test again. Confirm the current rule before relying on an old score.",
    },
    {
      question: "Do Scottish universities require the LNAT?",
      answer:
        "The University of Glasgow requires the LNAT for its main law programmes. Other Scottish universities may not, so check each one's admissions page.",
    },
    {
      question: "Which university weights the LNAT most heavily?",
      answer:
        "Bristol has stated a 60/40 split between Section A and the essay, with the LNAT forming a large part of the application. UCL uses a benchmark. Weighting varies, so research your targets.",
    },
    {
      question: "Does JGLS in India require the LNAT?",
      answer:
        "Yes. JGLS has made the LNAT-UK its mandatory entrance test for its integrated law programmes and assesses only Section A. It is the first Indian law school to adopt the LNAT.",
    },
    {
      question: "How do I decide which LNAT universities to target?",
      answer:
        "Match your academic profile, target score and essay strength to how each university uses the test, then balance ambitious and realistic choices across your five UCAS slots. We can help you build that shortlist.",
    },
  ],
  cta: {
    eyebrow: "Next Step",
    heading: "Turn this shortlist into a smarter ==LNAT application plan==",
    text: "Once you have 3 to 5 credible targets, move into the individual university guides and pair them with your preparation strategy, essay planning, and application timeline.",
    buttonLabel: "Explore Application Guidance",
    buttonHref: "/how-to-apply",
  },
};

export type UniversitiesIndexContent = typeof UNIVERSITIES_INDEX_DEFAULTS;

export const UNIVERSITIES_INDEX_PAGE: PageDef<UniversitiesIndexContent> = {
  id: "universities",
  title: "Universities archive page (/universities)",
  group: "Archive pages",
  path: "/universities",
  notes:
    "The /universities archive, top to bottom. meta {title, description} is the <title> and search description. schema.itemListName " +
    "names the ItemList in the JSON-LD. hero: breadcrumbs {home, current} (the breadcrumb trail and its JSON-LD), eyebrow, the h1 as " +
    "titleLead (first line) + titleHighlight (gold second line), answerTitle + answer (the 'What are LNAT Universities?' quick-answer box), " +
    "bullets[], and stats {total, required, countries}: three number cards whose value contains {count}, filled in from the database " +
    "(published universities / those with LNAT requirement 'Required' / distinct countries); keep {count} in value. shortlist: the " +
    "'University Research' section (eyebrow, heading, paragraphs[], cardEyebrow, steps[] = the numbered 'How To Shortlist' steps). " +
    "directory: the filterable list's header (eyebrow, heading, intro), searchLabel, searchPlaceholder, allRegionsLabel (first filter " +
    "button; the other buttons are the countries of the published universities), the empty state (emptyTitle, emptyText, clearLabel), " +
    "and card: the fixed labels on every university card ({requirement} = the university's LNAT requirement, {year} = its year " +
    "established, {name} = its name; fallbackDescription shows when it has no excerpt/short description, lawRankingFallback when it has " +
    "no law ranking). featured: the 'Featured Universities' section (eyebrow, heading, text, card labels; fallbackDescription with " +
    "{name}). scores: the 'Scores And Shortlisting' section (eyebrow, heading, text, cards[] {icon, title, description} with icon one of " +
    "globe, graduation-cap, compass, check-circle (anything else shows the globe), noteEyebrow, note). faqSection: the FAQ headings " +
    "(heading is followed by highlightedHeading in gold). faqs[] {question, answer}: the FAQ cards and the FAQPage JSON-LD, plain text " +
    "only. cta: the closing 'Next Step' banner (eyebrow, heading, text, buttonLabel, buttonHref). Markup: shortlist.heading, " +
    "directory.heading, featured.heading, scores.heading and cta.heading mark their gold-gradient words with ==highlight==; " +
    "hero.answer, hero.bullets, hero.stats.*.text, shortlist.paragraphs, shortlist.steps, directory.intro, directory.emptyText, " +
    "featured.text, scores.text, scores.cards[].description, scores.note and cta.text take **bold** and [link](/path); every other field " +
    "is plain text (the card labels sit inside the card's own link). Not edited here: the university cards, their names, " +
    "countries, rankings, LNAT requirements, descriptions and images, which featured universities are shown (up to 3 marked featured, " +
    "else the first 3), the country filters and the counts: all come from the database, connector type 'university'. Brand facts are " +
    "type 'site-settings'. Exam facts (scores, deadlines, which universities require the LNAT) must stay factual and sourced.",
  defaults: UNIVERSITIES_INDEX_DEFAULTS,
};

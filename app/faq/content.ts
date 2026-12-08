import type { PageDef } from "@/lib/pages/types";

/*
  Copy of /faq, editable through the CMS (the /mcp connector's "page" type,
  id "faq"). app/faq/page.tsx keeps the layout, the JSON-LD structure and the
  database fetch; every word a reader sees comes from here. The FAQ entries
  stored in the database (connector type "faq") stay there: `faqs` below is the
  page's built-in list, shown only while the database has no published FAQ.
*/

export const FAQ_DEFAULTS = {
  meta: {
    title: "LNAT FAQ 2027: Format, Score, Fees, Deadlines, Universities & India",
    description:
      "The most complete LNAT FAQ for Indian students — format, scoring, universities, JGLS, fees, registration, deadlines, results and preparation.",
  },
  hero: {
    // Also the BreadcrumbList JSON-LD.
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "FAQs", href: "/faq" },
    ],
    badge: "Complete LNAT Answer Hub",
    // The heading is two parts: titleLead (navy), a line break on large screens, then titleHighlight (gold gradient).
    titleLead: "LNAT FAQ: The Complete Answer Hub",
    titleHighlight: "for Indian Students",
    lead:
      "The complete LNAT FAQ for Indian students, grouped by theme and updated each cycle. If your question is not here, message us and we will answer it.",
    askLabel: "Ask a Question",
    browseLabel: "Browse Topics",
    closeLabel: "Close Answer",
    // The question cards scrolling in the hero's two columns (odd items left, even items right);
    // a click opens the answer in a pop-up.
    featured: [
      {
        question: "What is the LNAT?",
        answer:
          "The LNAT is a 2h15m computer-based admissions test for undergraduate law. It has 42 multiple-choice questions and one essay, and it tests reasoning and writing rather than legal knowledge.",
      },
      {
        question: "What is the full form of LNAT?",
        answer: "LNAT stands for Law National Aptitude Test, also called the National Admissions Test for Law.",
      },
      {
        question: "What is the LNAT exam pattern?",
        answer:
          "Section A has 42 multiple-choice questions on 12 passages in 95 minutes. Section B is one essay from three prompts in 40 minutes.",
      },
      {
        question: "What is a good LNAT score?",
        answer:
          "There is no universal pass mark. A score of 25+ is broadly competitive, while the most selective universities often see higher averages.",
      },
      {
        question: "Which universities require the LNAT?",
        answer:
          "Nine UK universities require it: Oxford, Cambridge, UCL, LSE, KCL, Durham, Bristol, Glasgow and SOAS, with additional international universities including JGLS.",
      },
      {
        question: "Is the LNAT required in India?",
        answer:
          "Yes. JGLS requires LNAT-UK as its mandatory entrance test, and Indian students applying to UK LNAT universities also need it.",
      },
      {
        question: "When does registration open?",
        answer:
          "Registration opens on 1 August for entry the following year, and testing runs from 1 September to 31 July.",
      },
      {
        question: "Can I retake the LNAT?",
        answer: "No. You get one sitting per admissions cycle, and only the first attempt counts.",
      },
      {
        question: "How long should I prepare?",
        answer: "Usually 6-12 weeks of timed practice, with an earlier start recommended for Oxbridge applicants.",
      },
      {
        question: "Do you offer LNAT coaching?",
        answer: "Yes. We offer online and in-person LNAT coaching with mentor feedback and full mocks.",
      },
    ],
  },
  categoryNav: {
    heading: "Filter by Category",
  },
  // Small labels of the category sections' answer pop-up (database FAQs show a review date and a source link).
  faqList: {
    closeLabel: "Close Answer",
    lastReviewedLabel: "Last Reviewed:",
    sourceLabel: "View Official Source",
  },
  // The built-in FAQ list, grouped on the page by `category`. Shown only while the database
  // holds no published FAQ (see the notes).
  faqs: [
    {
      category: "LNAT basics",
      question: "What is the LNAT?",
      answer:
        "The Law National Aptitude Test is a 2h15m computer-based admissions test for undergraduate law, with 42 multiple-choice questions in Section A, scored out of 42, and one essay in Section B, 40 minutes. It tests reasoning and writing, not legal knowledge.",
    },
    {
      category: "LNAT basics",
      question: "What is the full form of LNAT?",
      answer: "LNAT stands for Law National Aptitude Test, also called the National Admissions Test for Law.",
    },
    {
      category: "LNAT basics",
      question: "Who administers the LNAT?",
      answer:
        "Content is managed by the LNAT Consortium, based at the University of Oxford, and the test is delivered worldwide by Pearson VUE.",
    },
    {
      category: "LNAT basics",
      question: "Is the LNAT hard?",
      answer:
        "It is challenging mainly because of time pressure, not specialist content. With timed practice and feedback, most students improve their score.",
    },
    {
      category: "Format & scoring",
      question: "What is the LNAT exam pattern?",
      answer:
        "Section A has 42 multiple-choice questions on 12 passages in 95 minutes, scored out of 42. Section B is one essay from three prompts in 40 minutes. Total test time is 2 hours 15 minutes.",
    },
    {
      category: "Format & scoring",
      question: "How is the LNAT scored?",
      answer:
        "Section A is scored automatically out of 42: your LNAT score. Section B is not auto-scored; it is sent to universities, some of which read it. Oxford marks it centrally.",
    },
    {
      category: "Format & scoring",
      question: "What is a good LNAT score?",
      answer:
        "There is no universal pass mark. A score of 25+ is broadly competitive; Oxford's shortlisted and offer-holder averages are near 29-31. Target your chosen universities.",
    },
    {
      category: "Format & scoring",
      question: "What is the average LNAT score?",
      answer:
        "Across all candidates the average typically sits in the low-to-mid 20s out of 42. Selective universities' applicants average higher.",
    },
    {
      category: "Format & scoring",
      question: "Is the Section B essay scored?",
      answer:
        "Not numerically by the test. It is provided to universities; some assess it, including Oxford, while others rely on Section A.",
    },
    {
      category: "Universities",
      question: "Which universities require the LNAT?",
      answer:
        "Nine UK universities require the LNAT: Oxford, Cambridge, UCL, LSE, KCL, Durham, Bristol, Glasgow and SOAS, plus IE University in Spain, NUS and SUSS in Singapore and JGLS in India.",
    },
    {
      category: "Universities",
      question: "Does every university use the essay?",
      answer:
        "No. Oxford reads it; Bristol weights it; others use it variably or rely on Section A. JGLS uses Section A only.",
    },
    {
      category: "Universities",
      question: "Can one LNAT score go to multiple universities?",
      answer:
        "Yes. Results are sent automatically to the LNAT universities among your UCAS choices, so you sit the test once.",
    },
    {
      category: "Universities",
      question: "Which universities stopped using the LNAT?",
      answer:
        "Nottingham stopped from 2022 entry. The list can change, so confirm requirements for your application year.",
    },
    {
      category: "India & JGLS",
      question: "Is the LNAT required in India?",
      answer:
        "Yes. JGLS now requires the LNAT-UK as its mandatory entrance test, and UK applications from India have always required it for LNAT universities.",
    },
    {
      category: "India & JGLS",
      question: "Does JGLS use the essay?",
      answer: "No. Only Section A is assessed for JGLS admissions.",
    },
    {
      category: "India & JGLS",
      question: "Where can I take the LNAT in India?",
      answer: "At 40+ Pearson VUE centres including Delhi, Mumbai, Bengaluru, Chennai, Hyderabad and Pune.",
    },
    {
      category: "India & JGLS",
      question: "How much does the LNAT cost in India?",
      answer: "GBP 120 outside the UK/EU, paid in GBP. Budget for currency conversion and bank charges.",
    },
    {
      category: "Registration, deadlines & results",
      question: "When does registration open?",
      answer:
        "Registration opens on 1 August for entry the following year; testing runs from 1 September to 31 July. For 2027 entry, registration opens 1 August 2026.",
    },
    {
      category: "Registration, deadlines & results",
      question: "When is the LNAT deadline?",
      answer:
        "It varies by university. Oxford and Cambridge are earliest, usually requiring candidates to sit by mid-October. London universities ask for earlier sittings than most, while others align with the main UCAS cycle.",
    },
    {
      category: "Registration, deadlines & results",
      question: "Can I retake the LNAT?",
      answer: "No. You get one sitting per cycle, and only the first attempt counts.",
    },
    {
      category: "Registration, deadlines & results",
      question: "When do I get my LNAT results?",
      answer:
        "Universities receive results automatically, usually within about 24 hours. Candidates can access their own results at set points in the year.",
    },
    {
      category: "Preparation",
      question: "How long should I prepare?",
      answer: "Usually 6-12 weeks of timed practice; Oxbridge applicants should start earlier.",
    },
    {
      category: "Preparation",
      question: "How do I prepare for Section A?",
      answer:
        "Use timed sets, review every error, focus on assumptions and conclusions, and practise pacing the final questions.",
    },
    {
      category: "Preparation",
      question: "How do I prepare for Section B?",
      answer:
        "Write timed essays with feedback. Focus on a clear position, both sides of the argument and a real conclusion.",
    },
    {
      category: "Preparation",
      question: "Are official practice papers free?",
      answer:
        "Yes. The official LNAT website offers free practice papers and sample essays. Do not rely on unofficial copies.",
    },
    {
      category: "Preparation",
      question: "Do you offer LNAT coaching?",
      answer:
        "Yes. We offer online and in-person LNAT coaching with mentor feedback and full mocks. Message us for details.",
    },
  ],
  // The dark "Still have questions?" card at the bottom (components/faq/FAQFinalCTA.tsx).
  finalCta: {
    avatars: [
      { src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=faces", alt: "Advisor" },
      { src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=faces", alt: "Advisor" },
      { src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=faces", alt: "Advisor" },
    ],
    avatarMore: "+4",
    eyebrow: "Still Have Questions?",
    heading: "Get direct answers from our ==Admissions Experts==",
    text:
      "Stop guessing your way through the UK law school application process. Speak directly with our advisors for personalized strategies, LNAT prep guidance, and university shortlisting.",
    askLabel: "Ask a Question",
    whatsappLabel: "WhatsApp Chat",
    whatsappHref: "{{BRAND.whatsappUrl}}",
    responseNote: "Experts online — Average response time < 2 hours",
  },
};

export type FaqContent = typeof FAQ_DEFAULTS;

export const FAQ_PAGE: PageDef<FaqContent> = {
  id: "faq",
  title: "FAQ page",
  group: "Main pages",
  path: "/faq",
  notes:
    "The /faq page, top to bottom. meta {title, description} is the search snippet. hero: breadcrumbs[] {label, href} (also the " +
    "BreadcrumbList JSON-LD), badge (the pill), titleLead (navy first part of the H1) and titleHighlight (the gold second part, on " +
    "its own line on large screens), lead, askLabel (opens the enquiry form), browseLabel (second button), closeLabel (the pop-up's " +
    "close button) and featured[] {question, answer}: the question cards scrolling in the hero (items 1, 3, 5... in the left column, " +
    "2, 4, 6... in the right); clicking one shows its answer in a pop-up. These featured cards are separate from the FAQ list below " +
    "and are not in the FAQ JSON-LD. categoryNav.heading is the sticky category bar's title; faqList holds the answer pop-up's small " +
    "labels (closeLabel, lastReviewedLabel, sourceLabel: the last two only show on database FAQs that have a review date / source URL). " +
    "THE FAQ LIST: the category sections show EITHER the database FAQ entries OR the built-in `faqs` list here, never both. When the " +
    "database holds at least one published FAQ (connector type 'faq'), the page shows only those, sorted by category name A-Z and then " +
    "by creation date, and `faqs` here is ignored entirely. Only when the database holds no published FAQ does the page fall back to " +
    "`faqs` (in the order written here). Either way the sections and the category bar's tabs follow the categories in order of first " +
    "appearance in the list being shown (one section per distinct `category` text; spelling must match exactly to group), and the " +
    "FAQPage JSON-LD lists the same questions. So to add or change a question people see, edit the 'faq' items when any exist; edit " +
    "`faqs` here only for the fallback. faqs[] {category, question, answer} and hero.featured[] are plain text: no markup, no HTML. " +
    "finalCta is the dark card at the bottom: avatars[] {src, alt} (three round photos), avatarMore (the badge after them), eyebrow, " +
    "heading (==text== marks the gold gradient words), text, askLabel (opens the enquiry form), whatsappLabel / whatsappHref (keep " +
    "{{BRAND.whatsappUrl}}; the number is edited in 'site-settings') and responseNote. The /how-to-apply page shows the same card " +
    "from its own finalCta field. Exam facts (fees, dates, scores, university lists) must stay factual and sourced.",
  defaults: FAQ_DEFAULTS,
};

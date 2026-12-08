import type { PageDef } from "@/lib/pages/types";

/*
  Copy of /how-to-apply, editable through the CMS (the /mcp connector's "page"
  type, id "how-to-apply"). app/how-to-apply/page.tsx keeps the layout and the
  JSON-LD structure; components/how-to-apply/* keep the styling, icons and
  animation; every word a reader (or a search engine) sees comes from here.
*/

export const HOW_TO_APPLY_DEFAULTS = {
  meta: {
    title: "How to Apply for UK Law from India 2027: LNAT, UCAS & Steps",
    description:
      "Step-by-step guide to applying for law at UK universities and JGLS from India — qualifications, LNAT, UCAS, deadlines and interviews.",
  },
  // Structured data only (not shown on the page): the Article and HowTo JSON-LD.
  schema: {
    headline: "How to Apply for UK & JGLS Law from India: Full Guide",
    description:
      "Step-by-step guide to applying for law at UK universities and JGLS from India: qualifications, LNAT, UCAS, deadlines and interviews.",
    howToName: "How to apply for UK law from India",
    howToDescription: "A practical application path for Indian students applying to UK law universities and JGLS.",
    howToSteps: [
      "Choose your universities from the nine UK LNAT universities and JGLS if applying in India.",
      "Check academic requirements, including A-level, IB or accepted Indian-board equivalency.",
      "Register and sit the LNAT via Pearson VUE; pay GBP 120 outside the UK/EU; one attempt per cycle.",
      "Apply through UCAS with up to five choices, personal statement and reference.",
      "Attend interviews if shortlisted, especially for Oxbridge, then respond to offers.",
    ],
  },
  hero: {
    // Also the BreadcrumbList JSON-LD.
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "How To Apply", href: "/how-to-apply" },
    ],
    badge: "India Application Guide",
    // The heading is two parts: titleLead (navy), a line break on large screens, then titleHighlight (gold gradient).
    titleLead: "How to Apply for UK & JGLS Law from India:",
    titleHighlight: "Full Guide",
    lead:
      "To apply for UK law from India: meet the academic requirements, register and sit the LNAT, apply through UCAS with up to five choices, submit your personal statement and reference, and attend interviews where required. JGLS uses the LNAT directly.",
    mentorLabel: "Talk to a Mentor",
    deadlinesLabel: "View Key Deadlines",
    trustNote: "Oxford and Cambridge have the earliest deadline",
    image: {
      src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80&auto=format&fit=crop",
      alt: "Elite University Architecture",
    },
    // The two floating cards over the photo.
    ucasCard: {
      step: "Step 01",
      title: "UCAS Application",
    },
    lnatCard: {
      title: "LNAT Registration",
      text: "Secure your test date",
      statusLabel: "Status",
      status: "Action Required",
    },
  },
  deadlines: {
    eyebrow: "Key Deadlines",
    heading: "Plan early for ==2027 entry==",
    text:
      "Oxford and Cambridge move first, while London universities often expect earlier LNAT sittings than the main UCAS deadline. Always verify dates on UCAS and each university page before submitting.",
    jglsTitle: "Applying to JGLS in India",
    jglsText:
      "JGLS requires the LNAT-UK and assesses only Section A. Sit the LNAT, then apply to JGLS within its admission windows. The same LNAT sitting can support both UK and JGLS applications.",
    tableTitle: "Application timeline",
    rows: [
      {
        date: "1 August 2026",
        milestone: "LNAT registration and booking open",
      },
      {
        date: "1 Sep 2026 - 31 Jul 2027",
        milestone: "LNAT testing window",
      },
      {
        date: "On or before 15 October 2026",
        milestone: "Oxford and Cambridge: sit LNAT and submit UCAS by the early deadline",
      },
      {
        date: "Late 2026",
        milestone:
          "London universities such as UCL, LSE and KCL ask for earlier LNAT sittings; check each university",
      },
      {
        date: "Mid-late January 2027",
        milestone: "Main UCAS equal-consideration deadline; verify the exact date on UCAS",
      },
    ],
  },
  timeline: {
    eyebrow: "Step-by-Step Guide",
    heading: "The application steps for ==UK & JGLS law==",
    text:
      "A practical roadmap from shortlisting and academic requirements to LNAT booking, UCAS submission, interviews and offers.",
    // Each card's small label reads "<stepLabel> <number> • <subtitle>".
    stepLabel: "Step",
    steps: [
      {
        numeral: "I",
        title: "Choose your universities",
        subtitle: "Shortlist LNAT universities",
        icon: "landmark",
        content:
          "Choose your universities from the nine UK LNAT universities, and include JGLS if you are applying in India. Your shortlist determines your LNAT timing, essay strategy and deadline pressure.",
      },
      {
        numeral: "II",
        title: "Check academic requirements",
        subtitle: "Grades and equivalency",
        icon: "user-plus",
        content:
          "Check academic requirements for each course, including A-levels, IB or accepted equivalents. Oxford, for example, lists A-levels AAA or IB 38 with 6,6,6 at Higher Level; Indian-board equivalency must be confirmed university by university.",
      },
      {
        numeral: "III",
        title: "Register and sit the LNAT",
        subtitle: "Pearson VUE booking",
        icon: "calendar-check",
        content:
          "Register and book through Pearson VUE, pay the international fee, choose your test centre and sit the LNAT once in the cycle. Oxford and Cambridge applicants must finish earliest.",
      },
      {
        numeral: "IV",
        title: "Apply through UCAS",
        subtitle: "One application, five choices",
        icon: "laptop",
        content:
          "Submit one UCAS application with up to five choices, a personal statement and a reference. You cannot apply to both Oxford and Cambridge in the same cycle.",
      },
      {
        numeral: "V",
        title: "Interview and respond to offers",
        subtitle: "Final admissions stage",
        icon: "mail-check",
        content:
          "Attend interviews if shortlisted, especially for Oxbridge, then respond to conditional or unconditional offers through UCAS. JGLS has its own direct admissions process in India.",
      },
    ],
  },
  howWeHelp: {
    eyebrow: "Expert Support",
    heading: "Build a personalised application ==timeline==",
    text:
      "Applying from India means managing grades, LNAT booking, UCAS choices, personal statement work and deadlines together. We help you turn that into a clear plan.",
    services: [
      {
        icon: "book-open",
        title: "Shortlist and UCAS planning",
        desc: "We help you connect your Indian academic profile with realistic UK law choices, UCAS deadlines, personal statement planning and the five-choice application strategy.",
      },
      {
        icon: "target",
        title: "LNAT timing and preparation",
        desc: "We map your LNAT test date around Oxford, Cambridge, London universities or JGLS, then align Section A and essay preparation to that timeline.",
      },
      {
        icon: "shield-check",
        title: "JGLS and UK route clarity",
        desc: "We explain how one LNAT sitting can support UK applications and JGLS, while keeping Section A-only and essay-heavy strategies separate.",
      },
    ],
    buttonLabel: "Book a Free Strategy Session",
  },
  // The FAQ cards (components/universities/FAQSection.tsx) and the FAQPage JSON-LD.
  faq: {
    eyebrow: "Application FAQ",
    heading: "Frequently asked questions about",
    highlightedHeading: "applying from India",
    items: [
      {
        question: "How do Indian students apply to UK universities for law?",
        answer:
          "Through UCAS: one online application with up to five course choices, plus the LNAT for LNAT universities, a personal statement, a reference and, where required, an interview.",
      },
      {
        question: "Do I need the LNAT to apply for UK law?",
        answer:
          "For the nine LNAT universities, yes. Many other UK law courses do not require it, so it depends on your shortlist.",
      },
      {
        question: "What grades do I need for UK law?",
        answer:
          "Top universities expect strong grades. Oxford, for example, asks for A-levels AAA or IB 38 with 6,6,6 at Higher Level, or an accepted equivalent. Requirements vary by university.",
      },
      {
        question: "Can I apply with CBSE or ISC results?",
        answer:
          "Indian Standard XII alone is often not accepted as a direct equivalent at the most selective universities. Many Indian applicants offer A-levels, the IB or a recognised foundation route. Check each university's international page.",
      },
      {
        question: "Do I need IELTS for UK law?",
        answer:
          "Usually yes, unless exempt. Selective universities ask for a high IELTS score, often around 7.0-7.5. Verify the exact threshold for your university.",
      },
      {
        question: "What is UCAS?",
        answer:
          "UCAS is the centralised UK undergraduate application service. You submit one application listing up to five courses; your LNAT results are sent to universities automatically.",
      },
      {
        question: "How many universities can I apply to?",
        answer:
          "Up to five course choices on UCAS. Note that you cannot apply to both Oxford and Cambridge in the same cycle.",
      },
      {
        question: "When is the UCAS deadline for law?",
        answer:
          "Oxford and Cambridge: 15 October. The main UCAS deadline falls in mid-to-late January; verify the exact date for your cycle on ucas.com.",
      },
      {
        question: "When should I start my application?",
        answer:
          "Begin 12-18 months ahead. For 2027 entry, plan your LNAT and UCAS work across 2026, with Oxbridge applicants finishing earliest.",
      },
      {
        question: "What goes in a law personal statement?",
        answer:
          "Genuine engagement with law: relevant reading, reasoning and motivation shown through specific examples rather than generic statements.",
      },
      {
        question: "Do I need work experience for UK law?",
        answer:
          "It is not required for undergraduate law, though reading and reasoning matter. Demonstrated interest counts more than formal legal experience.",
      },
      {
        question: "Will I be interviewed?",
        answer:
          "Some universities, notably Oxford and Cambridge, interview shortlisted applicants. Interviews test how you think, not what you have memorised.",
      },
      {
        question: "How do offers work?",
        answer:
          "Universities make conditional or unconditional offers via UCAS. Conditional offers require you to meet stated grades, such as AAA.",
      },
      {
        question: "Do I need a visa to study law in the UK?",
        answer:
          "Yes. International students typically need a UK Student visa once they accept a place and meet the requirements. Apply after you have an offer and check current UKVI rules.",
      },
      {
        question: "How much does it cost to study law in the UK?",
        answer:
          "Overseas tuition is substantial and varies by university, plus living costs. Budget carefully and check each university's international fees.",
      },
      {
        question: "Can I apply to JGLS and UK universities with one LNAT?",
        answer:
          "Yes. The same LNAT sitting can support both, though JGLS assesses only Section A while UK universities may use both sections.",
      },
      {
        question: "Is the LNAT the only test I need?",
        answer:
          "For LNAT universities it is the admissions test for law. You will not usually need another admissions test, but always confirm course-specific requirements.",
      },
      {
        question: "Can I apply after the deadline?",
        answer:
          "Late applications are limited and university-dependent, mainly for international applicants, and Oxbridge deadlines are firm. Apply on time.",
      },
      {
        question: "Do I apply to JGLS through UCAS?",
        answer:
          "No. JGLS has its own admission process in India; you sit the LNAT and apply directly to JGLS within its windows.",
      },
      {
        question: "What if I miss my conditional offer grades?",
        answer:
          "You may be reconsidered, placed in Clearing, or lose the place depending on the university. Strong LNAT and grades reduce this risk.",
      },
    ],
  },
  // The dark "Still have questions?" card at the bottom (components/faq/FAQFinalCTA.tsx, shared with /faq).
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

export type HowToApplyContent = typeof HOW_TO_APPLY_DEFAULTS;

export const HOW_TO_APPLY_PAGE: PageDef<HowToApplyContent> = {
  id: "how-to-apply",
  title: "How to apply page",
  group: "Main pages",
  path: "/how-to-apply",
  notes:
    "The /how-to-apply page, top to bottom. meta {title, description} is the search snippet. schema is structured data only (not " +
    "shown): headline / description of the Article JSON-LD, howToName / howToDescription / howToSteps[] (one plain sentence per step) " +
    "of the HowTo JSON-LD. hero: breadcrumbs[] {label, href} (also the BreadcrumbList JSON-LD), badge (the pill), titleLead (navy first " +
    "part of the H1) and titleHighlight (gold second part, on its own line on large screens), lead, mentorLabel (opens the enquiry " +
    "form), deadlinesLabel (second button), trustNote (the small line under the buttons), image {src, alt} (the photo, hidden on " +
    "mobile), ucasCard {step, title} and lnatCard {title, text, statusLabel, status} (the two floating cards over the photo). " +
    "deadlines: eyebrow, heading, text, jglsTitle / jglsText (the JGLS box), tableTitle and rows[] {date, milestone} (the dated " +
    "timeline table). timeline: eyebrow, heading, text, stepLabel (cards read '<stepLabel> <n> • <subtitle>', n counted " +
    "automatically) and steps[] {numeral (the large faint Roman numeral), title, subtitle, icon, content}; steps[].icon is one of " +
    "landmark, user-plus, calendar-check, laptop, mail-check (anything else shows the landmark). howWeHelp: eyebrow, heading, text, " +
    "services[] {icon, title, desc} with icon one of book-open, target, shield-check (anything else shows the book), and buttonLabel " +
    "(opens the enquiry form). faq: eyebrow, heading (navy) + highlightedHeading (gold), items[] {question, answer} (plain text; also " +
    "the FAQPage JSON-LD). finalCta is the dark card at the bottom, the same card /faq shows from its own finalCta: avatars[] {src, " +
    "alt}, avatarMore, eyebrow, heading, text, askLabel, whatsappLabel / whatsappHref (keep {{BRAND.whatsappUrl}}; the number is " +
    "edited in 'site-settings') and responseNote. deadlines.heading, timeline.heading, howWeHelp.heading and finalCta.heading mark " +
    "their gold gradient words with ==text==; paragraphs (lead, text, jglsText, milestone, content, desc) may use **bold** and " +
    "[link](/path). Dates, fees, deadlines, grade requirements and university lists must stay factual and sourced: never guess them.",
  defaults: HOW_TO_APPLY_DEFAULTS,
};

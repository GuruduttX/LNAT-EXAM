import type { PageDef } from "@/lib/pages/types";

/*
  Copy of /about, editable through the CMS (the /mcp connector's "page" type,
  id "about"). app/about/page.tsx and components/about/* keep the layout, icons,
  animation and styling; every word a reader sees comes from here.
*/

export const ABOUT_DEFAULTS = {
  meta: {
    title: "About LNAT Exam India | Specialist LNAT Coaching for India",
    description:
      "LNAT Exam India is a specialist LNAT coaching brand for Indian law aspirants — meet our mentors, method and mission.",
  },
  // JSON-LD only (not shown on the page): the organisation, the AboutPage entry and the breadcrumb label.
  schema: {
    organizationName: "{{BRAND.name}}",
    organizationEmail: "{{BRAND.email}}",
    organizationDescription: "LNAT preparation and UK law admissions guidance for Indian students.",
    pageName: "About LNAT Exam India",
    pageDescription:
      "How LNAT Exam India approaches LNAT preparation, UK law admissions guidance, and editorial accuracy.",
    breadcrumbLabel: "About",
  },
  hero: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "About Us",
    eyebrow: "Specialist LNAT Coaching",
    title: "About LNAT Exam India: ==Specialist LNAT Coaching==",
    lead:
      "LNAT Exam India is a specialist LNAT preparation brand built for Indian law aspirants. The LNAT is all we do: we help students across India target the scores that open law admissions at top UK universities and at JGLS.",
    primaryLabel: "Meet Our Mentor",
    primaryHref: "#mentor",
    // Opens the enquiry pop-up form.
    secondaryLabel: "Get in touch",
  },
  purpose: {
    eyebrow: "Our Purpose",
    heading: "Why we exist",
    text:
      "Indian test-prep is built around CLAT, LSAT-India and domestic entrances; few coaches understand the LNAT or how UK universities use it. Families researching law abroad often get generic advice or material written for UK students. We exist to fix that with rigorous, honest, India-specific LNAT preparation.",
    items: [
      {
        icon: "graduation-cap",
        title: "Section A reasoning and timing",
        description:
          "We coach the reasoning, passage analysis, assumptions, conclusions and time pressure that cause most lost marks.",
      },
      {
        icon: "landmark",
        title: "Section B essay coaching",
        description:
          "Students practise essays under real exam conditions and receive feedback on argument, structure and clarity.",
      },
      {
        icon: "book-open-check",
        title: "Mocks and application guidance",
        description:
          "Full-length mocks, registration support, UCAS/JGLS timelines and university shortlisting are connected into one plan.",
      },
    ],
  },
  mentor: {
    eyebrow: "Lead Mentor",
    heading: "Learn from an Official ==Former IELTS Examiner==",
    text:
      "With years of experience assessing candidates for the British Council and IDP, our mentor knows exactly what top universities demand. Combining institutional language direction with elite exam strategy.",
    mainImage: "/images/LNAT-mentor.webp",
    mainImageAlt: "Mr. Alastair Murray, lead LNAT mentor",
    secondImage: "/images/LNAT-mentor-2.webp",
    secondImageAlt: "Mr. Alastair Murray working with academic materials",
    // featured: true = cream card with a navy icon tile (the first, most prestigious role); false = white card, light-gold tile.
    experience: [
      {
        icon: "award",
        featured: true,
        title: "British Council & IDP IELTS Examiner",
        organisation: "",
        points: [
          "Interviewed candidates directly for spoken English language proficiency.",
          "Examined and graded students' academic and general writing skills.",
        ],
      },
      {
        icon: "graduation-cap",
        featured: false,
        title: "Language & Program Director",
        organisation: "Chitkara University (Inlingua Institute)",
        points: [
          "Mentored students in French, Spanish, and English proficiency.",
          "Trained faculty and mentors to effectively guide students in communication.",
        ],
      },
      {
        icon: "building",
        featured: false,
        title: "Lead Trainer & Mentor",
        organisation: "Austech Language Institute",
        points: [
          "Prepared professionals for advanced English language proficiency tests.",
          "Mentored MBA and undergraduate students for IELTS and effective communication.",
        ],
      },
    ],
  },
  approach: {
    eyebrow: "Our Approach",
    heading: "What we do",
    text:
      "We coach Section A reasoning and timing, teach and mark Section B essays, run full-length mocks that reflect the real test environment, and guide the whole journey across shortlisting, UCAS/JGLS timelines, registration and deadlines.",
    linkLabel: "Explore topic hubs",
    linkHref: "/topics",
    promiseTitle: "Our method & promise",
    promises: [
      "A plan matched to target universities and deadlines.",
      "Regular timed practice and full-length mocks.",
      "Specific feedback on reasoning, timing and essay writing.",
      "Expert, current preparation without guaranteed score or admission claims.",
    ],
  },
  editorial: {
    eyebrow: "Editorial Accuracy",
    heading: "Current guidance matters because LNAT details can change",
    text:
      "Exam fees, dates, test formats and university requirements can change. We check time-sensitive claims against official LNAT and university sources before relying on them in student guidance.",
    // The cards are numbered 01, 02, 03 ... automatically.
    steps: [
      {
        icon: "search-check",
        title: "Timed deliberate practice",
        description:
          "Scores move through repeated timed work, review of every error and clear targets tied to the student’s test date.",
      },
      {
        icon: "file-check",
        title: "Honest mentor feedback",
        description:
          "Students receive specific feedback on weak question types, essay habits and the next practice priority.",
      },
      {
        icon: "shield-check",
        title: "No score guarantees",
        description:
          "We promise current preparation and straight answers, not invented statistics, guaranteed scores or admission promises.",
      },
    ],
    linkLabel: "Visit the official LNAT website",
    linkHref: "https://lnat.ac.uk/",
  },
  proof: {
    eyebrow: "People And Proof",
    heading: "Credibility should be verifiable",
    text:
      "Faculty profiles, reviewer credentials, results, and student stories should only appear when the underlying details have been verified and publication consent is in place. This page is intentionally structured to add those trust signals without inventing them.",
    standardLabel: "Publication Standard",
    standardText:
      "Named mentors, author profiles, and success stories will be added as verified records with clear attribution, credentials, and consent.",
  },
  faqSection: {
    eyebrow: "Coaching FAQ",
    heading: "Frequently asked questions about",
    highlightedHeading: "our coaching",
  },
  faqs: [
    {
      question: "Who is LNAT Exam India for?",
      answer:
        "Indian students and parents preparing for the LNAT for UK law universities or JGLS, from first-time researchers to applicants who need a stronger score.",
    },
    {
      question: "Do you offer online or in-person classes?",
      answer:
        "Both formats can be supported depending on the programme and location. Message us for the current online and in-person options.",
    },
    {
      question: "How long are your LNAT programmes?",
      answer:
        "Programmes typically run several weeks and are scaled to the student’s test date. We build the timeline around the earliest university deadline.",
    },
    {
      question: "What does a programme include?",
      answer:
        "Section A teaching and drills, Section B essay coaching with marked feedback, full-length mocks and mentor support, depending on the programme chosen.",
    },
    {
      question: "How much does coaching cost?",
      answer:
        "Fees depend on the programme format and support level. Message us for current options; we recommend the most cost-effective fit, not the most expensive one.",
    },
    {
      question: "Do you offer a free trial or consultation?",
      answer:
        "You can request an initial consultation to discuss your target universities, test date and preparation stage.",
    },
    {
      question: "Who are your mentors?",
      answer:
        "Our mentors bring language assessment, exam preparation and admissions guidance experience. Full mentor details are shown on this page where credentials can be verified.",
    },
    {
      question: "Do you guarantee a score or admission?",
      answer:
        "No. The LNAT is one part of a competitive application and outcomes depend on many factors. We promise honest, expert preparation, not guarantees.",
    },
    {
      question: "What results have your students achieved?",
      answer:
        "We only publish outcomes that can be verified and shared with consent. We do not publish invented score improvements or admission claims.",
    },
    {
      question: "Do you help with JGLS preparation?",
      answer:
        "Yes. Since JGLS uses the LNAT-UK Section A only, we offer focused India-route preparation as well as full UK-application coaching.",
    },
    {
      question: "Do you help with the UCAS application?",
      answer:
        "Our core focus is the LNAT, with support around timelines, university shortlisting and application planning where relevant.",
    },
    {
      question: "Can I prepare alongside school or boards?",
      answer:
        "Yes. Most students do; timed practice and mocks can be spread across the weeks before the test.",
    },
    {
      question: "How do I enrol?",
      answer:
        "Message us on WhatsApp or use the enquiry form. We will discuss your target universities, timeline and the right programme.",
    },
    {
      question: "What are your batch sizes?",
      answer:
        "Batch structure depends on the programme. We keep feedback-focused formats so students can receive individual correction and guidance.",
    },
    {
      question: "Do you provide study materials and mocks?",
      answer:
        "Yes. Programmes can include practice sets, marked essays and full-length mocks. We also point students to official LNAT practice papers.",
    },
    {
      question: "What payment options do you accept?",
      answer:
        "Payment options are shared during enrolment based on the current programme and location.",
    },
    {
      question: "What is your refund or rescheduling policy?",
      answer:
        "Policy details are shared before enrolment so students and parents can make an informed decision.",
    },
    {
      question: "Which universities do you prepare students for?",
      answer:
        "All nine UK LNAT universities, with Oxbridge focus where needed, plus JGLS in India.",
    },
    {
      question: "How is your coaching different from generic tutoring?",
      answer:
        "We specialise in the LNAT and the universities that use it, with India-specific guidance rather than general tutoring with LNAT added as an extra subject.",
    },
    {
      question: "How can I contact you?",
      answer:
        "Use the enquiry form or WhatsApp button on the website. We usually reply as soon as the admissions guidance team is available.",
    },
  ],
  cta: {
    eyebrow: "Admissions Guidance",
    heading: "Have a question about your LNAT preparation?",
    text:
      "Share your goals and questions. Our team will help you identify a sensible next step for your preparation and university research.",
    // Opens the enquiry pop-up form.
    buttonLabel: "Request Guidance",
    note: "Your enquiry is shared only with the admissions guidance team.",
  },
};

export type AboutContent = typeof ABOUT_DEFAULTS;

export const ABOUT_PAGE: PageDef<AboutContent> = {
  id: "about",
  title: "About page",
  group: "Main pages",
  path: "/about",
  notes:
    "The /about page, top to bottom. meta {title, description}: the <title> and search snippet. schema: JSON-LD only, never shown " +
    "on the page (organizationName defaults to {{BRAND.name}}, organizationEmail to {{BRAND.email}}; pageName / pageDescription " +
    "describe the AboutPage; breadcrumbLabel is the breadcrumb schema's label). hero: breadcrumbHome / breadcrumbCurrent (the small " +
    "breadcrumb line), eyebrow, title (the H1; ==text== is the gold gradient part), lead, primaryLabel + primaryHref (gold button, " +
    "\"#mentor\" scrolls to the mentor section), secondaryLabel (opens the enquiry pop-up). purpose: eyebrow, heading, text and three " +
    "items {icon, title, description}. mentor: the lead-mentor section — eyebrow, heading (==text== gold gradient), text, the two photos " +
    "(mainImage / secondImage with mainImageAlt / secondImageAlt; an image is a site path such as /images/... or a URL on the site's " +
    "image host), and experience[] cards {icon, featured, title, organisation " +
    "(the gold line under the title; \"\" hides it), points[]}; featured: true = cream card with a navy icon tile, false = white card " +
    "with a light-gold tile. The mentor's credentials are factual: never invent or embellish them. approach: eyebrow, heading, text, " +
    "linkLabel + linkHref, and the navy card's promiseTitle + promises[]. editorial: eyebrow, heading, text, steps[] {icon, title, " +
    "description} (numbered 01, 02 ... automatically), linkLabel + linkHref (opens in a new tab). proof: eyebrow, heading, text, and " +
    "the side box standardLabel + standardText. faqSection {eyebrow, heading, highlightedHeading (the gold part)} heads the FAQ block; " +
    "faqs[] {question, answer} are the FAQ cards and also the FAQPage JSON-LD (plain text only, no markup). cta: the closing navy " +
    "banner — eyebrow, heading, text, buttonLabel (opens the enquiry pop-up), note. " +
    "Markup: hero.title and mentor.heading use ==text== for the gold gradient words; paragraph and list fields (hero.lead, *.text, " +
    "purpose.items[].description, mentor.experience[].points[], approach.promises[], editorial.steps[].description, " +
    "proof.standardText, cta.text) accept **bold** and [link](/path). Everything else is plain text. " +
    "Icons: purpose.items[].icon and editorial.steps[].icon are one of graduation-cap, landmark, book-open-check, search-check, " +
    "file-check, shield-check (anything else shows book-open-check); mentor.experience[].icon is one of award, graduation-cap, " +
    "building (anything else shows award). Brand facts (name, email, WhatsApp) are edited in 'site-settings'.",
  defaults: ABOUT_DEFAULTS,
};

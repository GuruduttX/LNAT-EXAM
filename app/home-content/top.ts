/*
  Copy of the top half of the home page (/): hero to "Meet your mentor".
  Spread into HOME_DEFAULTS by app/content.ts (page id "home"); each section's
  component in components/Home/ gets its slice as its `content` prop and keeps
  the layout, icons, colours and animation. Plain JSON only: this file is
  imported by client components.
*/

export const HOME_TOP_DEFAULTS = {
  hero: {
    brandLabel: "LNAT India",
    updatedBadge: "Updated June 2026",
    tag: "Specialist LNAT coaching for India",
    title: "LNAT Coaching in India — Built Around the LNAT, and Only the LNAT",
    text:
      "One test now opens two doors from India: undergraduate law at top UK universities and Jindal Global Law School. We prepare you for both, with focused coaching on the reading, reasoning and essay skills the LNAT actually measures — not a CLAT course with an LNAT chapter bolted on.",
    primaryCtaLabel: "Free LNAT consultation",
    secondaryCtaLabel: "Free Resources",
    // HTML id of the section the second button scrolls to.
    secondaryCtaTarget: "home-programmes",
    trustLine: "Live classes, timed mocks, essay feedback and mentor support",
    backgroundImage: "/images/home-hero-bg.webp",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Students studying for LNAT",
    imageBadgeTitle: "Section A: 42 questions",
    imageBadgeText: "95 minutes, scored out of 42",
    attemptPill: "One attempt per cycle",
    timelineTitle: "2026 Timeline",
    timeline: [
      { phase: "Registration Opens", date: "Aug 2026", done: true },
      { phase: "Testing Window", date: "Sep-Jul", done: true },
      { phase: "UCAS Deadline", date: "Mid-Oct", done: false },
    ],
    snapshotTitle: "Exam Snapshot",
    snapshot: [
      { label: "Format", value: "MCQs + Essay" },
      { label: "Duration", value: "2h 15m" },
      { label: "Used By", value: "UK + JGLS" },
    ],
    stats: [
      { value: "9", label: "UK Universities" },
      { value: "42", label: "Section A Questions" },
      { value: "2h 15m", label: "Exam Duration" },
      { value: "1", label: "Attempt Per Cycle" },
    ],
    universities: [
      "University of Oxford",
      "University of Cambridge",
      "UCL",
      "London School of Economics",
      "King's College London",
      "Durham University",
      "University of Bristol",
      "University of Glasgow",
      "SOAS",
      "Jindal Global Law School",
    ],
  },

  trustedUniversities: {
    eyebrow: "Institutional Trust",
    title: "Who accepts ==LNAT scores== in India and the UK?",
    text:
      "Your LNAT score unlocks the most prestigious undergraduate law programs globally. Each of these universities requires it as a core admission criterion.",
    requiredLabel: "LNAT Required",
    // accent: 6-digit hex (card top bar, badge, rank); tint: the card body's background colour.
    universities: [
      { name: "University of Oxford", location: "Oxford, UK", founded: "Est. 1096", rank: "#1 in UK", image: "/images/universities/oxford.webp", accent: "#0D1B3E", tint: "rgba(13,27,62,0.03)" },
      { name: "University of Cambridge", location: "Cambridge, UK", founded: "Est. 1209", rank: "#2 in UK", image: "/images/universities/cambridge.webp", accent: "#C9A84C", tint: "rgba(201,168,76,0.04)" },
      { name: "UCL", location: "London, UK", founded: "Est. 1826", rank: "Top 10 Global", image: "https://uclpress.co.uk/wp-content/uploads/2026/03/SOL-telegraph-header-1024x538.png", accent: "#C9A84C", tint: "rgba(201,168,76,0.03)" },
      { name: "London School of Economics", location: "London, UK", founded: "Est. 1895", rank: "Top 50 Global", image: "/images/universities/lse.webp", accent: "#0D1B3E", tint: "rgba(13,27,62,0.03)" },
      { name: "King's College London", location: "London, UK", founded: "Est. 1829", rank: "Top 40 Global", image: "/images/universities/kcl.webp", accent: "#C9A84C", tint: "rgba(201,168,76,0.03)" },
      { name: "University of Bristol", location: "Bristol, UK", founded: "Est. 1909", rank: "Top 60 Global", image: "/images/universities/bristol.webp", accent: "#0D1B3E", tint: "rgba(13,27,62,0.03)" },
      { name: "Durham University", location: "Durham, UK", founded: "Est. 1832", rank: "Top 100 Global", image: "/images/universities/durham.webp", accent: "#C9A84C", tint: "rgba(201,168,76,0.03)" },
      { name: "University of Glasgow", location: "Glasgow, UK", founded: "Est. 1451", rank: "Top 100 Global", image: "/images/universities/glasgow.webp", accent: "#0D1B3E", tint: "rgba(13,27,62,0.03)" },
    ],
    stats: [
      { value: "12+", label: "LNAT universities" },
      { value: "2026", label: "Admissions cycle" },
      { value: "500+", label: "Indian students placed" },
      { value: "80%", label: "Reasoning Focused" },
    ],
  },

  overview: {
    intro: {
      eyebrow: "Exam Overview",
      title: "What is the ==LNAT?==",
      text:
        "The LNAT (Law National Aptitude Test) is a 2-hour-15-minute, computer-based admissions test used by around ten UK universities and, in India, JGLS. It has two sections: 42 multiple-choice questions in 95 minutes (this produces your score out of 42) and one 40-minute essay. It tests reading, reasoning and argument — not legal knowledge — so there's no syllabus to memorise; there's a skill to build.",
      followUp: "New to it? [Start with our full guide: what is the LNAT.](/what-is-lnat)",
      pills: [
        { icon: "target", text: "42 MCQs & 1 Essay" },
        { icon: "globe", text: "UK Universities & JGLS" },
        { icon: "brain", text: "No Syllabus to Memorise" },
        { icon: "trending-up", text: "Tests Reading & Reasoning" },
      ],
    },
    whyIndia: {
      eyebrow: "Why It Matters Now For Indian Students",
      titleLead: "One Preparation Now Works For",
      titleHighlight: "Two Elite Routes",
      text:
        "For years the LNAT mattered only to Indian students aiming at the UK. That's changed. From 2026-27, JGLS made the LNAT its sole entrance test, replacing CLAT and LSAT-India for its LLB programmes. So the same preparation now works for two routes at once:",
      ukRoute: {
        title: "UK law schools",
        text: "Oxford, Cambridge, UCL, King's, LSE, Durham, Bristol, Glasgow, SOAS.",
        linkLabel: "See the full list of LNAT universities",
        linkHref: "/universities",
      },
      jglsRoute: {
        title: "JGLS (India)",
        text: "The LNAT is now mandatory, and only your Section A score is used.",
        linkLabel: "More on the LNAT in India",
        linkHref: "/topics/lnat-india",
      },
      testCentres:
        "You sit the test at one of **40+ Pearson VUE centres across India** — Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, Pune — for about **£120 (~₹13,000)**.",
    },
    whyUs: {
      eyebrow: "Built around LNAT",
      title: "Why ==LNAT Exam India==",
      text:
        "We're not a general law-entrance institute that added an LNAT module. The LNAT is the whole point of what we do, and that focus shows up in the coaching.",
      pills: [
        { icon: "user", text: "1 To 1 Sessions" },
        { icon: "award", text: "Mentor: Mr. Alastair Murray" },
        { icon: "users", text: "Small Batches" },
      ],
      reasons: [
        {
          icon: "map-pin",
          title: "India-Specific Strategy",
          text: "We coach for your reality — CBSE/ISC/IB backgrounds, the JGLS route, Indian test centres, INR fees, and the UCAS steps Indian applicants get wrong[cite: 1].",
        },
        {
          icon: "brain",
          title: "Proper Skill-Building",
          text: "Because the LNAT can't be crammed, we train the underlying abilities — argument analysis, inference, timed essay writing — rather than handing you facts to memorise[cite: 1].",
        },
        {
          icon: "target",
          title: "Accurate to the Current Test",
          text: "We teach the LNAT as it is today (four answer options per question, two sections, the 2027 cycle), not outdated material[cite: 1].",
        },
        {
          icon: "compass",
          title: "The Full Journey",
          text: "Registration, deadlines, university targeting and application support are part of the plan, not an afterthought[cite: 1].",
        },
      ],
    },
    snapshot: {
      eyebrow: "LNAT Exam Snapshot",
      title: "Everything You Need to Know",
      badge: "2026 Admissions",
      specs: [
        { icon: "book-open", label: "Section A", value: "MCQ Aptitude", sub: "32 questions · 95 min" },
        { icon: "pen", label: "Section B", value: "Essay Writing", sub: "1 essay · 40 min" },
        { icon: "clock", label: "Total Duration", value: "2h 15 mins", sub: "Computer-based exam" },
        { icon: "target", label: "No Prior Knowledge", value: "Aptitude Only", sub: "Reasoning & interpretation" },
        { icon: "map-pin", label: "Test Centres", value: "India-wide", sub: "Multiple cities available" },
        { icon: "check-circle", label: "Validity", value: "1 Application Cycle", sub: "Retake allowed annually" },
      ],
    },
    skills: {
      eyebrow: "Skills LNAT Develops",
      titleLead: "What are the six core competencies",
      titleHighlight: "tested by the LNAT?",
      text:
        "Every component of LNAT preparation directly builds the cognitive toolkit you'll use throughout your legal career — not just to pass an exam.",
      focusLabel: "focus",
      // pct: 0-100 (bar length and the number shown); color: 6-digit hex.
      items: [
        { icon: "brain", label: "Critical Thinking", pct: 95, color: "#0D1B3E" },
        { icon: "lightbulb", label: "Analytical Reasoning", pct: 90, color: "#C9A84C" },
        { icon: "pen", label: "Structured Writing", pct: 85, color: "#1A5276" },
        { icon: "book-open", label: "Reading Comprehension", pct: 88, color: "#6C1F6E" },
        { icon: "scale", label: "Argument Evaluation", pct: 92, color: "#B5451B" },
        { icon: "target", label: "Decision Making", pct: 87, color: "#154360" },
      ],
    },
    journey: {
      eyebrow: "Your LNAT Journey",
      title: "How does the LNAT pathway ==lead to a global law career?==",
      phaseLabel: "Phase",
      steps: [
        {
          number: "01",
          icon: "target",
          title: "Diagnostic",
          text: "A baseline assessment of your reading, reasoning and essay writing, and a target set against your chosen universities[cite: 1].",
        },
        {
          number: "02",
          icon: "book-open",
          title: "Skills",
          text: "Structured work on Section A question types and Section B essay technique, with worked examples[cite: 1].",
        },
        {
          number: "03",
          icon: "clock",
          title: "Timed Practice",
          text: "Full-length, exam-condition mocks with detailed feedback to build accuracy and pacing[cite: 1].",
        },
        {
          number: "04",
          icon: "pen-line",
          title: "Essay Coaching",
          text: "Individual feedback on timed essays to sharpen argument and structure[cite: 1].",
        },
        {
          number: "05",
          icon: "graduation-cap",
          title: "Application Support",
          text: "Registration, deadlines and university strategy so your score lands where it counts[cite: 1].",
        },
      ],
      ctaLabel: "Get Full Guidance",
    },
  },

  howWePrepare: {
    eyebrow: "Our Methodology",
    title: "How We Prepare You",
    text:
      "A structured, rigorous approach designed to build underlying analytical skills rather than relying on rote memorisation[cite: 1].",
    steps: [
      {
        number: "01",
        icon: "target",
        title: "Diagnostic",
        text: "A baseline assessment of your reading, reasoning and essay writing, and a target set against your chosen universities.",
      },
      {
        number: "02",
        icon: "book-open",
        title: "Skills",
        text: "Structured work on Section A question types and Section B essay technique, with worked examples.",
      },
      {
        number: "03",
        icon: "clock",
        title: "Timed practice & mocks",
        text: "Full-length, exam-condition mocks with detailed feedback to build accuracy and pacing.",
      },
      {
        number: "04",
        icon: "pen-line",
        title: "Essay coaching",
        text: "Individual feedback on timed essays to sharpen argument and structure.",
      },
      {
        number: "05",
        icon: "graduation-cap",
        title: "Application support",
        text: "Registration, deadlines and university strategy so your score lands where it counts.",
      },
    ],
    detailsLabel: "Programme Details",
    // Placeholder pills still waiting for the real programme details. gold: true = gold text and border.
    details: [
      { text: "Formats: [fill data]", gold: false },
      { text: "Duration: [fill data]", gold: false },
      { text: "Price: [fill data]", gold: true },
    ],
    ctaLabel: "See course options & fees",
    ctaHref: "#",
  },

  freeResources: {
    eyebrow: "Free LNAT Resources",
    titleLead: "Not ready to enrol?",
    titleHighlight: "Start anyway.",
    text:
      "Our free resources include practice papers and sample essays, and our guides cover the whole exam: Section A, Section B, scoring, registration and dates & deadlines.",
    listLabel: "Explore Library",
    links: [
      { number: "01", title: "What is the LNAT?", description: "The complete beginner's guide", href: "/what-is-lnat" },
      { number: "02", title: "LNAT universities", description: "Who requires it, and their expectations", href: "/universities" },
      { number: "03", title: "How to apply from India", description: "LNAT + UCAS, step by step", href: "/how-to-apply" },
      { number: "04", title: "LNAT topics", description: "Every guide in one place", href: "/topics" },
      { number: "05", title: "FAQ", description: "Quick answers to common questions", href: "/faq" },
    ],
  },

  mentor: {
    // No space before ==MENTOR==: the page has always shown "Meet yourMENTOR" (kept as it was).
    title: "Meet your==MENTOR==",
    image: "/images/LNAT-mentor.webp",
    imageAlt: "Mr. Alastair Murray",
    badgeLabel: "Lead Mentor",
    badgeText: "LNAT Exam India",
    eyebrow: "Who Teaches You",
    name: "Mr. Alastair Murray",
    bio:
      "Bringing decades of elite language assessment, pedagogy, and rigorous academic evaluation to your LNAT preparation. Your writing and reasoning are guided by an expert who understands the highest benchmarks of international assessment.",
    credentials: [
      {
        icon: "award",
        title: "IELTS Examiner (British Council & IDP)",
        text: "Extensive experience interviewing candidates for spoken English proficiency and examining academic and general writing skills at the highest international standards.",
      },
      {
        icon: "globe",
        title: "Language & Program Director",
        text: "Chitkara University (Inlingua Institute of Languages). Mentored students in multiple languages and trained university faculty to effectively guide students in English communication and fluency.",
      },
      {
        icon: "book-open",
        title: "Specialist Language Trainer",
        text: "Austech Language Institute. Mentored undergraduate and MBA professionals, preparing them for rigorous English language proficiency tests and critical communication.",
      },
    ],
  },
};

export type HomeTopContent = typeof HOME_TOP_DEFAULTS;

/** The part of the home page's connector notes that covers the fields above. */
export const HOME_TOP_NOTES =
  "hero (first screen): brandLabel + updatedBadge are the small top row; tag the pill above the H1; title the H1 (plain text); " +
  "text the paragraph under it; primaryCtaLabel the gold button (opens the enquiry form); secondaryCtaLabel the second button, which " +
  "scrolls to the element whose HTML id is secondaryCtaTarget (default 'home-programmes', a section the home page does not currently " +
  "show, so the button does nothing until it names an existing id); trustLine the line under the buttons; backgroundImage the " +
  "decorative full-bleed photo; image + imageAlt the photo card on the right (an images.unsplash.com URL, a site path such as " +
  "/images/x.webp, or a URL on the site's image host); imageBadgeTitle / imageBadgeText the caption on that photo; attemptPill the " +
  "white pill on its corner; timelineTitle + timeline[] {phase, date, done (true = gold tick)} the floating card top-left; " +
  "snapshotTitle + snapshot[] {label, value} the floating card bottom-right; stats[] {value, label} the tiles along the bottom; " +
  "universities[] the names scrolling in the strip under the hero. " +
  "trustedUniversities: eyebrow, title, text, requiredLabel (badge on every card), universities[] {name, location, founded, rank, " +
  "image, accent, tint} = the two scrolling card rows (fixed copy, not the database universities; accent is a 6-digit hex colour for " +
  "the card's top bar, badge and rank, the site uses #0D1B3E navy and #C9A84C gold; tint is the card body's background colour; image " +
  "a site path or full URL), stats[] {value, label} the strip below. " +
  "overview (the long 'What is the LNAT?' section, six blocks): intro {eyebrow, title, text (also used, as plain text, for the hidden " +
  "'What is the LNAT?' answer block read by search engines and screen readers), followUp (the line under it, with its [link](/path)), " +
  "pills[] {icon, text}}; whyIndia {eyebrow, titleLead (first line of the heading), titleHighlight (its gold second line), text, " +
  "ukRoute and jglsRoute {title, text, linkLabel, linkHref} (the light and the dark route card), testCentres (the bar under the " +
  "cards)}; whyUs {eyebrow, title, text, pills[] {icon, text}, reasons[] {icon, title, text} (cards alternate dark / gold)}; snapshot " +
  "{eyebrow, title, badge, specs[] {icon, label, value, sub}} (the dark exam strip; six columns on desktop); skills {eyebrow, " +
  "titleLead, titleHighlight (gold second line), text, focusLabel (word after each card's percentage), items[] {icon, label, pct (a " +
  "number 0-100: bar length and the figure shown), color (6-digit hex)}} (shown as bars and as cards); journey {eyebrow, title, " +
  "phaseLabel (shown as 'Phase 01'), steps[] {number, icon, title, text} (timeline nodes with hover cards), ctaLabel (button that opens " +
  "the enquiry form)}. " +
  "howWePrepare: eyebrow, title, text, steps[] {number, icon, title, text} (five cards laid out 3 + 2), detailsLabel, details[] {text, " +
  "gold (true = gold text and border)} (pills in the dark bar; still placeholders '[fill data]'), ctaLabel + ctaHref (the white button; " +
  "href is still '#'). " +
  "freeResources: eyebrow, titleLead, titleHighlight (gold italic second line), text, listLabel, links[] {number, title, description, " +
  "href} (the link index; the free resources themselves are the 'resource' type). " +
  "mentor: title, image + imageAlt (the mentor's photo), badgeLabel / badgeText (badge on the photo), eyebrow, name, bio, " +
  "credentials[] {icon, title, text}. " +
  "Markup: ==highlight== marks the gold words of trustedUniversities.title, overview.intro.title, overview.whyUs.title and " +
  "overview.journey.title (gold gradient) and mentor.title (gold italic; the default has no space before ==MENTOR==, so it reads " +
  "'Meet yourMENTOR'). The paragraphs hero.text, trustedUniversities.text, overview.intro.text, overview.whyIndia.text, " +
  "overview.whyIndia.testCentres, overview.whyUs.text, overview.skills.text, howWePrepare.text, freeResources.text and mentor.bio " +
  "take **bold** and [link](/path); overview.intro.followUp takes [link](/path). Everything else is plain text. Some defaults end " +
  "in a stray '[cite: 1]' that shows on the page. " +
  "Icon keys: overview pills / reasons / specs / skills / journey steps: target, globe, brain, trending-up, user, users, award, " +
  "map-pin, compass, book-open, pen, pen-line, clock, check-circle, lightbulb, scale, graduation-cap, star, zap, shield, briefcase, " +
  "building, landmark (unknown keys show a tick); howWePrepare.steps: target, book-open, clock, pen-line, graduation-cap, info " +
  "(unknown: target); mentor.credentials: award, globe, book-open (unknown: award). " +
  "Exam facts (sections, question counts, timings, fees, dates), university facts and the mentor's name and credentials must stay " +
  "factual and sourced: never invent them, and never write reviews, testimonials or results.";

/*
  Copy of the bottom half of the home page (/): exam pattern, admissions
  timeline, featured universities, topic hubs, why choose us, FAQ preview and
  the final CTA. app/content.ts spreads HOME_BOTTOM_DEFAULTS into the home
  page's defaults (page id "home"); the components keep layout, icons,
  colours and animation. Plain data only: this file is imported by client
  components.
*/

export const HOME_BOTTOM_DEFAULTS = {
  examPattern: {
    eyebrow: "Complete Exam Guide",
    heading: "LNAT Exam Pattern — ==Everything Explained==",
    intro:
      "A complete, research-backed breakdown of Section A, Section B, scoring policies, logistics for Indian students, and preparation strategy.",
    // Visually hidden key-facts table and summary (read by search engines and screen readers).
    keyFacts: {
      caption: "LNAT Exam Key Facts 2026",
      rows: [
        { label: "Exam Mode", value: "Computer-Based" },
        { label: "Total Duration", value: "2 Hours 15 Mins" },
        { label: "Section A", value: "42 MCQs (95 mins)" },
        { label: "Section B", value: "1 Essay (40 mins)" },
        { label: "Registration Fee", value: "£120 (~₹13,000)" },
      ],
      sections: [
        {
          heading: "Section A (Objective)",
          text: "42 Multiple Choice Questions focusing on Analytical Reasoning over 95 minutes.",
        },
        {
          heading: "Section B (Subjective)",
          text: "1 Argumentative Essay chosen from 3 prompts over 40 minutes.",
        },
      ],
    },
    overview: {
      tabLabel: "Overview",
      eyebrow: "At a Glance",
      heading: "Law National Aptitude Test",
      text: "A professionally calibrated diagnostic tool established in 2004 by the LNAT Consortium Ltd. — a not-for-profit entity. Administered globally by Pearson VUE. Measures cognitive aptitude, not legal knowledge.",
      heroStats: [
        { value: "95 min", label: "Section A Time" },
        { value: "40 min", label: "Section B Time" },
        { value: "42 MCQs", label: "Questions" },
        { value: "12", label: "Reading Passages" },
      ],
      facts: [
        { icon: "monitor", label: "Exam Mode", value: "Computer-Based", accent: "#0D1B3E" },
        { icon: "clock", label: "Total Duration", value: "2 Hours 15 Mins", accent: "#C9A84C" },
        { icon: "file-text", label: "Total Sections", value: "2 (A + B)", accent: "#1A5276" },
        { icon: "target", label: "Max Score (Sec A)", value: "42 / 42", accent: "#6C1F6E" },
        { icon: "book-open", label: "Section A", value: "42 MCQs · 95 min", accent: "#B5451B" },
        { icon: "pen", label: "Section B", value: "1 Essay · 40 min", accent: "#154360" },
        { icon: "users", label: "Established", value: "2004 · Non-profit", accent: "#0D1B3E" },
        { icon: "shield", label: "No Legal Knowledge", value: "Pure Aptitude Only", accent: "#C9A84C" },
      ],
      universitiesTitle: "LNAT Consortium Universities",
      scrollHint: "← scroll →",
      requiredBadge: "LNAT Required",
      indiaBadge: "🇮🇳 India",
      universities: [
        {
          name: "University of Oxford",
          location: "Oxford, UK",
          founded: "Est. 1096",
          image: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=400&q=80&auto=format&fit=crop",
          color: "#0D1B3E",
          india: false,
        },
        {
          name: "University of Cambridge",
          location: "Cambridge, UK",
          founded: "Est. 1209",
          image: "https://images.unsplash.com/photo-1562516155-e0c1ee44059b?w=400&q=80&auto=format&fit=crop",
          color: "#C9A84C",
          india: false,
        },
        {
          name: "UCL",
          location: "London, UK",
          founded: "Est. 1826",
          image: "https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?w=400&q=80&auto=format&fit=crop",
          color: "#8B1A1A",
          india: false,
        },
        {
          name: "LSE",
          location: "London, UK",
          founded: "Est. 1895",
          image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=80&auto=format&fit=crop",
          color: "#1A5276",
          india: false,
        },
        {
          name: "King's College London",
          location: "London, UK",
          founded: "Est. 1829",
          image: "https://images.unsplash.com/photo-1543832923-44667a44c804?w=400&q=80&auto=format&fit=crop",
          color: "#6C1F6E",
          india: false,
        },
        {
          name: "University of Bristol",
          location: "Bristol, UK",
          founded: "Est. 1909",
          image: "https://images.unsplash.com/photo-1448630360428-65456885c650?w=400&q=80&auto=format&fit=crop",
          color: "#B5451B",
          india: false,
        },
        {
          name: "Durham University",
          location: "Durham, UK",
          founded: "Est. 1832",
          image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&q=80&auto=format&fit=crop",
          color: "#154360",
          india: false,
        },
        {
          name: "SOAS University of London",
          location: "London, UK",
          founded: "Est. 1916",
          image: "https://images.unsplash.com/photo-1581344895194-dc3c0d6e5be2?w=400&q=80&auto=format&fit=crop",
          color: "#1B5E20",
          india: false,
        },
        {
          name: "Jindal Global Law School",
          location: "Sonipat, India",
          founded: "Est. 2009",
          image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&q=80&auto=format&fit=crop",
          color: "#C9A84C",
          india: true,
        },
      ],
      note: "**Jindal Global Law School (JGLS)** joined the consortium in 2025–26 as the **only Indian member institution**, making LNAT its sole entrance exam and replacing CLAT/LSAT-India for its LLB programs.",
    },
    sectionA: {
      tabLabel: "Section A",
      eyebrow: "Section A — Objective",
      heading: "Analytical Reasoning · MCQ",
      stats: [
        { value: "95 min", label: "Time Allowed" },
        { value: "42 Qs", label: "Questions" },
        { value: "12", label: "Passages" },
      ],
      weightLabel: "Section Weight in Exam",
      // Width of the gold bar, in percent.
      weightPercent: 70.4,
      weightNote: "70.4% of total exam time (95 of 135 mins)",
      structureTitle: "Passage Structure",
      passageCount: { value: "12", label: "Argumentative passages" },
      questionsPerPassage: { value: "3–4", label: "Questions per passage" },
      // danger: true shows a red bullet.
      structurePoints: [
        {
          text: "Passages span philosophy, ethics, science, politics, sociology — no subject gives prior advantage.",
          danger: false,
        },
        { text: "4 answer options per question (updated from 5). No negative marking.", danger: false },
        {
          text: "Passage shown left, questions right on Pearson VUE interface. Can flag & revisit.",
          danger: false,
        },
        { text: "Once Section A time expires or is submitted, it is permanently locked.", danger: true },
      ],
      questionTypesTitle: "Question Type Breakdown",
      exampleLabel: "Example format",
      questionTypes: [
        {
          title: "Unstated Assumptions",
          color: "#0D1B3E",
          desc: "Identify the hidden premise upon which the writer's entire argument depends. If this assumption were false, the argument would collapse.",
          example: '"Author argues X leads to Y. What must be assumed for this to hold?"',
        },
        {
          title: "Objective vs Subjective",
          color: "#C9A84C",
          desc: "Distinguish between hard empirical evidence and the author's personal commentary, opinion, or interpretation.",
          example: '"Which statement is a fact rather than the author\'s opinion?"',
        },
        {
          title: "Logical Deduction",
          color: "#1A5276",
          desc: "Identify conclusions that MUST follow if premises are accepted as true — even if they contradict real-world facts.",
          example: '"If the passage\'s claims are correct, which conclusion necessarily follows?"',
        },
        {
          title: "Fine-grained Discrimination",
          color: "#6C1F6E",
          desc: "Distinguish between closely related propositions. Deliberately includes 'almost right' distractors requiring precision.",
          example: '"Which best describes the author\'s PRIMARY argument (not secondary)?"',
        },
      ],
      warning:
        "**Critical rule:** Bringing external knowledge into Section A is a trap. Work solely from information within the passage. Real-world facts that contradict a premise are irrelevant.",
      tip: "**No negative marking** — never leave a question blank. Eliminate known falsehoods first, then make an educated guess.",
    },
    sectionB: {
      tabLabel: "Section B",
      eyebrow: "Section B — Subjective",
      heading: "Argumentative Essay",
      stats: [
        { value: "40 minutes", label: "Time Allowed" },
        { value: "3 prompts", label: "Choose 1" },
        { value: "750 words", label: "Max Length" },
      ],
      warning:
        "**Critical distinction:** Section B is NOT scored by the LNAT Consortium, Pearson VUE, or Edexcel. The raw essay is sent directly to each university's admissions tutors. Oxford independently scores it; UCL evaluates it rigorously alongside Section A.",
      environmentTitle: "Digital Essay Environment",
      environment: [
        { icon: "monitor", label: "Word Processor", value: "Rudimentary only", sub: "Cut, Copy, Paste, Undo, Redo" },
        { icon: "shield", label: "No Spell-check", value: "Natural English only", sub: "No grammar assistance" },
        { icon: "bar-chart", label: "Word Counter", value: "Built-in", sub: "Visible throughout" },
        { icon: "alert-circle", label: "Final Submission", value: "Irreversible", sub: "No return after End Review" },
      ],
      environmentTip:
        "Keyboard layout varies by centre. Some Indian Pearson VUE centres use local configurations — verify in advance to avoid disruption during the 40-minute essay.",
      wordCountTitle: "Word Count Strategy",
      wordScale: {
        shortLabel: "Too short",
        longLabel: "Too long",
        minLabel: "Under 350",
        optimalLabel: "★ 500–600 words optimal",
        maxLabel: "Over 750",
      },
      wordCountPoints: [
        { text: "500–600 words is the LNAT Consortium's explicitly recommended optimal length.", danger: false },
        {
          text: "Too little gives insufficient material for admissions tutors to evaluate your reasoning.",
          danger: false,
        },
        { text: "Exceeding 600–700 words leads to structural collapse and loss of conciseness.", danger: true },
      ],
      criteriaTitle: "What Admissions Tutors Evaluate",
      // score is shown as a badge: "Critical" is red, "High" gold, anything else navy.
      criteria: [
        { label: "Clear Thesis", desc: "A definitive stance stated early. No fence-sitting.", score: "Critical" },
        { label: "Argument Structure", desc: "Logical progression from premise to conclusion.", score: "Critical" },
        {
          label: "Counterargument Handling",
          desc: "Acknowledge then systematically dismantle opposing views.",
          score: "High",
        },
        {
          label: "Assumption Declaration",
          desc: "Explicitly state underlying assumptions your argument depends on.",
          score: "High",
        },
        {
          label: "Written English",
          desc: "Clarity and conciseness — no spell-check or grammar assistance.",
          score: "High",
        },
        { label: "Word Economy", desc: "Optimal: 500–600 words. Maximum: 750 words.", score: "Moderate" },
      ],
      promptsTitle: "Historical Sample Essay Prompts",
      // {n} is the prompt's number.
      promptButton: "Prompt {n}",
      promptLabel: "Sample Prompt",
      prompts: [
        "Should judges be elected rather than appointed?",
        "Make the best case you can for public funding of the arts.",
        "Are there sufficient grounds to justify the sacrifice of traditional liberties to defeat terrorism?",
        "Should voting be compulsory in a democracy?",
        "How much should students contribute financially to their own degrees?",
        "Is political correctness important to society?",
      ],
    },
    scoring: {
      tabLabel: "Scoring",
      eyebrow: "Score Architecture",
      heading: "No Universal Pass Mark",
      text: "No scaled percentile conversion or universal pass threshold exists. Section A produces a raw score out of 42. Section B is not scored by the Consortium — universities evaluate it independently.",
      stats: [
        { value: "42", label: "Max Section A Score", sub: "Raw mark, no negative marking" },
        { value: "29.4", label: "UCL Offer Holder Avg", sub: "Historical average" },
        { value: "28–32", label: "Competitive Target", sub: "For Oxford, UCL, LSE, Cambridge" },
      ],
      tip: "Scores of 30+ are considered exceptional and well above the global average. Target 28–32 minimum for highly competitive applications.",
      policiesTitle: "Institutional Scoring Policies",
      sectionALabel: "Section A Usage",
      sectionBLabel: "Section B Usage",
      keyLabel: "Key:",
      universities: [
        {
          name: "University of Oxford",
          sectionA: "High — primary shortlisting tool",
          sectionB: "High — independently scored, anonymised, used for interview selection",
          keyPoint: "Proprietary internal essay rubric.",
          color: "#0D1B3E",
        },
        {
          name: "UCL",
          sectionA: "High — historical average for offer-holders: 29.4/42",
          sectionB: "High — excellent MCQ but poor essay routinely rejected",
          keyPoint: "Both components evaluated rigorously.",
          color: "#8B1A1A",
        },
        {
          name: "University of Bristol",
          sectionA: "60% of LNAT evaluation",
          sectionB: "40% of LNAT evaluation",
          keyPoint: "LNAT = 40% of total UCAS evaluation.",
          color: "#B5451B",
        },
        {
          name: "Cambridge",
          sectionA: "High — primary shortlisting",
          sectionB: "Evaluated alongside academic records",
          keyPoint: "Replaced Cambridge Law Test in 2021.",
          color: "#C9A84C",
        },
        {
          name: "KCL & LSE",
          sectionA: "High emphasis",
          sectionB: "Moderate — less decisive than Oxford/UCL",
          keyPoint: "Distinguishes borderline candidates.",
          color: "#6C1F6E",
        },
        {
          name: "JGLS (India)",
          sectionA: "Only Section A evaluated for admission",
          sectionB: "Disregarded unless borderline",
          keyPoint: "MCQ-only. Waives ₹13k fee from tuition.",
          color: "#154360",
        },
      ],
    },
    logistics: {
      tabLabel: "Logistics",
      facts: [
        { icon: "map-pin", label: "India Test Centres", value: "40 across India" },
        { icon: "credit-card", label: "Registration Fee", value: "£120 (~₹13,000)" },
        { icon: "rotate-ccw", label: "Retake Policy", value: "Once per cycle" },
        { icon: "monitor", label: "Test Delivery", value: "Pearson VUE" },
      ],
      feeNote:
        "JGLS reportedly deducts the £120 LNAT registration fee from first-year tuition for admitted students, effectively making the test free for Indian students joining JGLS.",
      citiesTitle: "Indian Test Centre Cities (Major Hubs)",
      cities: [
        "New Delhi",
        "Mumbai",
        "Bangalore",
        "Chennai",
        "Kolkata",
        "Hyderabad",
        "Pune",
        "Ahmedabad",
        "Dehradun",
        "Manipal",
        "Sonipat",
        "Jaipur",
      ],
      moreCities: "+28 more cities",
      rulesTitle: "Test Day Regulations",
      rules: [
        { text: "Personal belongings are barred from the testing room entirely.", danger: true },
        { text: "Only a portable whiteboard and marker provided — no paper.", danger: true },
        { text: "You may only sit LNAT once per admissions cycle (Sep 1 – Jul 31).", danger: true },
        { text: "Multiple attempts in the same cycle invalidate subsequent scores.", danger: true },
        { text: "Results cannot be carried forward to future academic years.", danger: true },
        { text: "Booking is done exclusively online via the LNAT portal — not at test centres.", danger: false },
        { text: "Payment via major international credit/debit cards at time of booking.", danger: false },
      ],
      deadlinesTitle: "Deadline Matrix by Target University",
      deadlineColumns: {
        institution: "Target Institution",
        registration: "LNAT Registration",
        test: "Test Deadline",
        ucas: "UCAS Deadline",
      },
      deadlines: [
        {
          target: "Oxford & Cambridge",
          registration: "Sep 15 (prior year)",
          test: "Oct 15 (prior year)",
          ucas: "Oct 15 (prior year)",
          color: "#0D1B3E",
        },
        {
          target: "KCL, LSE, UCL",
          registration: "Before test date",
          test: "Dec 31 (prior year)",
          ucas: "Jan 14 (entry year)",
          color: "#8B1A1A",
        },
        {
          target: "Bristol & Durham",
          registration: "Before test date",
          test: "Jan 14 (entry year)",
          ucas: "Jan 14 (entry year)",
          color: "#B5451B",
        },
        {
          target: "Other Consortium",
          registration: "Before test date",
          test: "Late Jan (entry year)",
          ucas: "Jan 14 (entry year)",
          color: "#1A5276",
        },
        {
          target: "Late (Intl. Only)",
          registration: "Jul 25 (entry year)",
          test: "Jul 31 (entry year)",
          ucas: "Jun 30 (entry year)",
          color: "#6C1F6E",
        },
      ],
      deadlineWarning:
        "**Oct 15 is absolute for Oxford/Cambridge.** Students who treat it as the start of their process will find it's already too late — preparation must begin 5+ months earlier.",
    },
    strategy: {
      tabLabel: "Strategy",
      warning:
        "The LNAT Consortium firmly disavows commercial coaching and paid preparatory courses. Third-party simulators often misrepresent the interface and create false security.",
      challengesTitle: "Indian Student Cognitive Pivot Required",
      challenges: [
        {
          challenge: "Rote learning habits",
          solution: "LNAT actively punishes memorisation. Shift to analysing why an argument holds, not what it says.",
        },
        {
          challenge: "Formulaic essay writing",
          solution:
            "CBSE/ICSE essays follow templates. LNAT demands a clear stance, counterargument dismantling, and assumption-driven reasoning.",
        },
        {
          challenge: "External knowledge in MCQ",
          solution: "Real-world knowledge is a trap in Section A. Practise working only from the passage text.",
        },
        {
          challenge: "Speed under cognitive load",
          solution: "12 passages in 95 minutes = ~8 mins/passage. Practice reading dense prose at speed daily.",
        },
        {
          challenge: "Commercial coaching over-reliance",
          solution:
            "The Consortium warns that third-party simulators misrepresent the interface. Prioritise official materials.",
        },
      ],
      readingTitle: "Active Reading Method (Daily Practice)",
      readingIntro:
        "As you read complex editorial pieces, habitually interrogate the text with these three questions:",
      readingQuestions: [
        {
          question: "1. Assumptions",
          answer:
            "What unstated premises does this argument depend on? If one were false, does the whole argument collapse?",
        },
        {
          question: "2. Evidence vs Commentary",
          answer: "Which statements are empirical facts? Which are the author's personal interpretation or opinion?",
        },
        {
          question: "3. Counterargument",
          answer:
            "How would a critic dismantle this argument? What evidence would they cite? What would your rebuttal be?",
        },
      ],
      resourcesTitle: "Preparation Resources (Priority Order)",
      // priority is shown as a badge: "Essential" is gold, "High" navy, anything else grey.
      resources: [
        {
          name: "LNAT Official Simulator",
          type: "Free",
          desc: "On-screen practice tests mirroring exact Pearson VUE software. Most accurate preparation available.",
          priority: "Essential",
        },
        {
          name: "LNAT Paper Practice Tests",
          type: "Free",
          desc: "Official paper-based tests from the Consortium for comprehension practice.",
          priority: "Essential",
        },
        {
          name: "LSAT Sample Questions",
          type: "Free/Paid",
          desc: "US Law School Admission Test — shorter passages but highly analogous logical reasoning. Use when LNAT materials are exhausted.",
          priority: "High",
        },
        {
          name: "The Economist",
          type: "Free/Paid",
          desc: "Dense editorial arguments across politics, economics, science. Daily active reading practice.",
          priority: "High",
        },
        {
          name: "Financial Times / Guardian",
          type: "Free/Paid",
          desc: "High-quality journalism with complex analytical content for comprehension conditioning.",
          priority: "High",
        },
        {
          name: "Critical Thinking — A. Fisher",
          type: "Book",
          desc: "Recommended by the LNAT Consortium for formal logical reasoning foundation.",
          priority: "Recommended",
        },
        {
          name: "Critical Thinking for Students — van den Brink-Budgen",
          type: "Book",
          desc: "Consortium-recommended for argument evaluation and assumption identification.",
          priority: "Recommended",
        },
        {
          name: "Thinking From A to Z — N. Warburton",
          type: "Book",
          desc: "Develops the vocabulary of logical argumentation needed for both sections.",
          priority: "Recommended",
        },
      ],
      dualEntryTitle: "Strategic Dual-Entry Advantage for Indian Students",
      dualEntryText:
        "One LNAT sitting simultaneously qualifies you for top UK law schools (Oxford, Cambridge, UCL, LSE) AND Jindal Global Law School — India's only LNAT Consortium member. JGLS also deducts the £120 test fee from first-year tuition. A single, well-prepared exam opens doors on two continents.",
    },
  },

  timeline: {
    eyebrow: "2026 Admissions Timeline",
    heading: "Plan Your ==LNAT Journey==",
    intro:
      "A comprehensive schedule of critical milestones, registration deadlines, and testing windows required for the elite university admissions cycle. Missing a deadline can invalidate your entire application.",
    allFilterLabel: "ALL",
    // Filter buttons after "ALL"; each shows the milestones whose categories include it.
    filters: ["UCAS", "LNAT", "OXBRIDGE", "INTERVIEWS"],
    actionPlanLabel: "Student Action Plan",
    noteLabel: "Strategic Note",
    // urgency is shown as a badge: "critical" (red), "important" (gold) or "normal" (grey).
    milestones: [
      {
        month: "JAN — JUL 2026",
        title: "Early Preparation Phase",
        summary: "Students begin profile building, LNAT preparation, and legal reading.",
        categories: ["LNAT"],
        urgency: "normal",
        icon: "graduation-cap",
        details: [
          "Build academic profile and supercurricular depth.",
          "Read legal essays, current affairs, and opinion journalism.",
          "Begin structured LNAT preparation.",
          "Draft early personal statement ideas.",
        ],
        note: "This is unofficial preparation time, but it heavily influences elite law school outcomes.",
      },
      {
        month: "MAY 2026",
        title: "UCAS Applications Open",
        summary: "Students can officially begin their UCAS application for 2027 entry.",
        categories: ["UCAS"],
        urgency: "important",
        icon: "file-text",
        details: [
          "Create UCAS account.",
          "Start drafting personal statement.",
          "Shortlist universities.",
          "Understand LNAT university requirements.",
        ],
        note: "Strong applicants usually begin drafting applications months before submission.",
      },
      {
        month: "AUGUST 2026",
        title: "LNAT Registration Opens",
        summary: "Students can now reserve their LNAT testing slot.",
        categories: ["LNAT"],
        urgency: "important",
        icon: "clock",
        details: [
          "Book LNAT exam slot early.",
          "Choose preferred test center.",
          "Continue refining UCAS application.",
          "Practice timed comprehension sections.",
        ],
        note: "Popular testing centers in India fill quickly during peak admissions season.",
      },
      {
        month: "SEPTEMBER 2026",
        title: "Testing & Submission Window",
        summary: "UCAS submissions and LNAT testing officially begin.",
        categories: ["UCAS", "LNAT"],
        urgency: "important",
        icon: "calendar-clock",
        details: [
          "Begin submitting completed UCAS applications.",
          "Attempt LNAT during the early testing cycle.",
          "Finalize academic references and documents.",
          "Review Oxbridge-specific requirements.",
        ],
        note: "Taking the LNAT earlier gives more buffer before the Oxford deadline.",
      },
      {
        month: "15 OCTOBER 2026",
        title: "Oxbridge Final Deadline",
        summary: "The most critical deadline for elite UK law applicants.",
        categories: ["UCAS", "LNAT", "OXBRIDGE"],
        urgency: "critical",
        icon: "shield-alert",
        details: [
          "Submit Oxford or Cambridge UCAS application.",
          "Complete LNAT before the deadline.",
          "Applicable for Medicine, Dentistry, and Veterinary courses too.",
          "Late submissions are generally not accepted.",
        ],
        note: "Missing this deadline can invalidate an Oxbridge law application entirely.",
      },
      {
        month: "NOV — DEC 2026",
        title: "Oxbridge Interviews",
        summary: "Shortlisted applicants are invited for academic interviews.",
        categories: ["INTERVIEWS", "OXBRIDGE"],
        urgency: "important",
        icon: "graduation-cap",
        details: [
          "Prepare for analytical and discussion-based interviews.",
          "Expect critical thinking and reasoning questions.",
          "Review personal statement and submitted material.",
          "Practice structured argument formation.",
        ],
        note: "Oxford interviews evaluate intellectual curiosity more than memorized legal knowledge.",
      },
      {
        month: "JANUARY 2027",
        title: "Main UCAS Deadline",
        summary: "Final application deadline for most non-Oxbridge universities.",
        categories: ["UCAS"],
        urgency: "critical",
        icon: "file-text",
        details: [
          "Submit applications for remaining UK universities.",
          "Ensure all academic references are completed.",
          "Track application confirmations and communications.",
          "Prepare for potential university-specific follow-ups.",
        ],
        note: "Many top universities outside Oxbridge still receive highly competitive law applications.",
      },
    ],
    updates: {
      eyebrow: "2026 Cycle Updates",
      title: "Critical Adjustments",
      intro:
        "The LNAT Consortium has finalized the testing windows. Ensure your application remains valid by adhering to these hard deadlines.",
      items: [
        "Indian students applying to Oxford Law should ideally complete LNAT preparation before September.",
        "UCAS and LNAT are separate systems — both are required for LNAT universities.",
        "Predicted Class 12 scores play a major role in UK undergraduate admissions.",
      ],
    },
    notes: {
      eyebrow: "Admissions Notes",
      title: "Understanding the UK Flow",
      intro:
        "UCAS is not an entrance examination. It is the centralized university application platform used by students applying to UK undergraduate programs.",
      purposes: [
        {
          title: "UCAS Purpose",
          points: ["Submit applications", "Personal statement", "Academic references"],
        },
        {
          title: "LNAT Purpose",
          points: ["Critical reasoning", "Reading comprehension", "Argumentative essay"],
        },
      ],
      clarificationTitle: "Important Clarification",
      clarification:
        "For universities such as Oxford, UCL, LSE, and King’s College London, students must complete both the UCAS application and the LNAT examination. One does not replace the other.",
    },
  },

  featuredUniversities: {
    badge: "Featured Institutions",
    heading: "Explore Premier LNAT Law Schools",
    description:
      "The Law National Aptitude Test is the key benchmark used by global tier-one institutions to select exceptional talent for their highly competitive undergraduate law cohorts.",
    // The large picture card above the grid (fixed copy, not a database university).
    spotlight: {
      name: "University of Oxford",
      location: "Oxford, United Kingdom",
      description:
        "Consistently ranked as the world’s premier center for legal scholarship, Oxford requires a commanding performance in both Sections A and B of the LNAT to clear its rigorous pre-interview screening thresholds.",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop",
      imageAlt: "University of Oxford campus",
      ranking: "#1 Globally",
      showRequiredBadge: true,
      ctaLabel: "Examine Entry Benchmarks",
      metaTitle: "Faculty of Law Admissions Parameters",
      // highlight: true shows the item as a bordered gold badge.
      meta: [
        { icon: "shield-check", label: "LNAT Required", value: "", highlight: true },
        { icon: "map-pin", label: "Oxford", value: "UK", highlight: false },
        { icon: "trophy", label: "World Rank", value: "#1 Law", highlight: false },
        { icon: "calendar-clock", label: "Deadlines Apply", value: "Oct 15", highlight: false },
      ],
    },
    gridTitle: "Consortium Partners & Participating Institutions",
    requiredLabel: "LNAT Required",
    cardLinkLabel: "Explore Details",
    // {name} is filled in with each university's name.
    cardImageAlt: "{name} campus",
  },

  topicHubs: {
    eyebrow: "Topic Hubs",
    heading: "Start with the LNAT guidance hubs that matter most",
    intro:
      "Explore curated hub pages that connect preparation guides, university requirements, admissions strategy, and practical next steps in one structured path.",
    viewAllLabel: "View All Hubs",
    viewAllHref: "/topics",
    hubBadge: "Hub",
    guidesLabel: "Guides",
    universitiesLabel: "Unis",
    topicsLabel: "Topics",
    cardLinkLabel: "Explore This Hub",
  },

  whyChooseUs: {
    eyebrow: "Institutional Paradigm",
    heading: "Trusted LNAT Admissions Guidance",
    intro:
      "Bridging elite Indian law aspirants with premier global universities through highly precise, non-commercial advisory systems.",
    pillars: [
      {
        icon: "graduation-cap",
        title: "Expert LNAT Guidance",
        description:
          "Methodical training architectural strategies focusing on Section A processing speed and diagnostic verbal patterns.",
      },
      {
        icon: "file-text",
        title: "Premium Essay Appraisal",
        description: "Rigorous analytical review of Section B arguments mirroring elite university criteria.",
      },
      {
        icon: "compass",
        title: "Institutional Strategy",
        description: "Custom alignment of your profile with specific threshold trends of the LNAT Consortium.",
      },
      {
        icon: "users",
        title: "Personalized Mentorship",
        description: "Direct strategic paths managed by legal consultants well-versed in global admissions.",
      },
      {
        icon: "calendar-check",
        title: "Current 2026 Curriculum",
        description: "Exclusively tailored resources capturing recent critical reasoning assessment frameworks.",
      },
      {
        icon: "award",
        title: "Application Refinement",
        description:
          "Polishing structural narrative alignment across UCAS components and legal personal statements.",
      },
    ],
    // The button opens the enquiry form pop-up.
    ctaLabel: "Get Expert Guidance",
    metricsTitle: "Admissions Standards Metric",
    metrics: [
      { value: "100%", label: "Consortium Universities" },
      { value: "Premium", label: "Strategic Focus" },
      { value: "2026 Entry", label: "Curriculum Standard" },
    ],
  },

  faqPreview: {
    badge: "Admissions Guidance",
    heading: "Frequently Asked Questions",
    intro:
      "Clear, structured answers covering the LNAT, UCAS applications, Oxbridge admissions timelines, and the broader UK law school application process for Indian students.",
    faqLabel: "FAQ",
    guidanceLabel: "Guidance Note",
    guidanceText:
      "Elite UK law admissions evaluate reasoning, intellectual depth, consistency of preparation, and academic potential rather than memorized legal knowledge.",
    // Also the home page's FAQPage JSON-LD. number is the card's "FAQ 01" label and large background number.
    faqs: [
      {
        number: "01",
        question: "Do you coach for both UK universities and JGLS?",
        answer:
          "Yes. The LNAT is the entrance test for both, so one preparation covers UK law schools and JGLS. For JGLS, only your Section A score is used[cite: 1].",
      },
      {
        number: "02",
        question: "Is the coaching online?",
        answer: "Yes, we offer online live 1-to-1 mentorship and small batch formats.",
      },
      {
        number: "03",
        question: "When should I start preparing?",
        answer:
          "Ideally a few months before your deadline. Because the LNAT builds skills rather than knowledge, steady practice over 6–8+ weeks beats last-minute cramming[cite: 1].",
      },
      {
        number: "04",
        question: "How much does the LNAT itself cost?",
        answer:
          "About £120 (~₹13,000) from India, paid to the LNAT at booking — separate from any coaching fee[cite: 1].",
      },
      {
        number: "05",
        question: "What score should I aim for?",
        answer:
          "There's no fixed pass mark; the national average is around the mid-20s and top universities look higher. See our scoring guide[cite: 1].",
      },
    ],
    moreLabel: "Explore More Questions",
    moreHref: "/faq",
  },

  finalCta: {
    badge: "Your Future Starts Here",
    heading: "Ready to start?",
    text: "Book a free consultation and we'll map your LNAT plan around your target universities and deadline[cite: 1].",
    // images.unsplash.com photos are resized through Unsplash; other allowed hosts through next/image.
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f",
    imageAlt: "Historic university architecture",
    primaryLabel: "Book a free LNAT consultation",
    primaryHref: "/contact",
    secondaryLabel: "Explore Timeline",
    secondaryHref: "#exam-timeline",
    whatsappLabel: "WhatsApp an Expert",
    whatsappHref: "{{BRAND.whatsappUrl}}",
    trustPoints: ["Official 2026 Curriculum", "95% Top-Tier Placement Rate"],
  },
};

export type HomeBottomContent = typeof HOME_BOTTOM_DEFAULTS;

export const HOME_BOTTOM_NOTES =
  "examPattern: the tabbed 'LNAT Exam Pattern' guide. heading marks its gold words with ==highlight==; keyFacts is the visually " +
  "hidden key-facts table and summary read by search engines and screen readers. One object per tab, in the fixed order overview, " +
  "sectionA, sectionB, scoring, logistics, strategy (tabLabel is the tab's name; the tab icons stay in code). Alert boxes " +
  "(sectionA.warning/tip, sectionB.warning/environmentTip, scoring.tip, logistics.feeNote/deadlineWarning, strategy.warning) and " +
  "overview.note take **bold**; an empty one is hidden. Icons (overview.facts[].icon, sectionB.environment[].icon, " +
  "logistics.facts[].icon) are one of monitor, clock, file-text, target, book-open, pen, users, shield, bar-chart, alert-circle, " +
  "map-pin, credit-card, rotate-ccw (any other name shows an info icon). accent / color fields are 6-digit hex colours such as " +
  "#0D1B3E (the code adds transparency to them). danger: true shows a bullet in red. sectionB.criteria[].score is the badge text: " +
  "Critical (red), High (gold), anything else navy; strategy.resources[].priority likewise: Essential (gold), High (navy), anything " +
  "else grey. sectionA.weightPercent is the width of the time bar. sectionB.promptButton fills {n} with the prompt's number. " +
  "overview.universities[] are the consortium cards (india: true adds the India badge). " +
  "timeline: the '2026 Admissions Timeline'. heading takes ==highlight==. milestones[] are the cards in order: categories are the " +
  "filter tags each card belongs to (match the names in filters, which are the buttons after allFilterLabel); urgency is critical " +
  "(red), important (gold) or normal (grey) and is shown as a badge; icon is one of graduation-cap, file-text, clock, calendar-clock, " +
  "shield-alert. updates is the dark card, notes the 'Understanding the UK Flow' panel. " +
  "featuredUniversities: the section's headings, the large Oxford spotlight card (fixed copy; spotlight.meta[].icon is one of " +
  "shield-check, map-pin, trophy, calendar-clock; highlight: true shows it as a gold badge; value may be empty) and the labels on the " +
  "university cards (cardImageAlt fills {name}). The six cards themselves are the universities marked featured (type 'university'). " +
  "topicHubs: headings, the 'View All Hubs' link and the labels on the hub cards; the hubs shown are set by topicHubSlugs and edited as " +
  "type 'topic'. " +
  "whyChooseUs: pillars[].icon is one of graduation-cap, file-text, compass, users, calendar-check, award; ctaLabel is the button that " +
  "opens the enquiry form; metrics[] is the strip at the bottom. " +
  "faqPreview: faqs[] are the home page's question cards (number is the 'FAQ 01' label) and also its FAQPage structured data; " +
  "answers take [links](/path) and **bold**. The full FAQ page's entries are type 'faq'. " +
  "finalCta: the closing banner (the blog index keeps its own copy of it). image is an images.unsplash.com, Cloudflare R2 or " +
  "res.cloudinary.com address; whatsappHref keeps {{BRAND.whatsappUrl}} (the number is set in site-settings).";

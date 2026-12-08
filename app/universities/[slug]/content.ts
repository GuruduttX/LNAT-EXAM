import type { PageDef } from "@/lib/pages/types";

/*
  Copy every /universities/<slug> page shares, editable through the CMS (the /mcp
  connector's "page" type, id "university-template"). page.tsx and the
  components in components/universities/detail keep the layout, icons, styling
  and animation. Everything that belongs to one university (name, rankings,
  fees, admissions, city life, student experience, careers, FAQs, sources,
  images, its hero eyebrow/headline/CTAs...) is that university's item in the
  "university" type and is not edited here.

  Per-university placeholders, filled in by page.tsx on each page:
    {name}       the university's full name
    {shortName}  its short name (the full name when it has none)
    {city}       its city (else its location, else cityLife.cityFallback)
  Per-item placeholders, filled in by the component that shows the text:
    {value}  the university's value next to the label (see notes)
    {n}      a 1-based number (image / card number)
    {count}  a count of images or notes
    {date}   the last fact-check date
    {shown} / {total} / {type}  the source list's counts and active filter
*/

export const UNIVERSITY_TEMPLATE_DEFAULTS = {
  // Used only when the university's own metaTitle / metaDescription (and shortDescription) are empty.
  meta: {
    title: "{name} LNAT Guide | LNAT Exam India",
    description: "Explore LNAT admissions, student life, and application guidance for {name}.",
    notFoundTitle: "University Not Found | LNAT Exam India",
  },
  // Hero breadcrumb; the BreadcrumbList JSON-LD uses the same labels and links.
  breadcrumb: {
    homeLabel: "Home",
    homeHref: "/",
    universitiesLabel: "Universities",
    universitiesHref: "/universities",
  },
  // JSON-LD WebPage name / Article headline when the university has no schemaTitle or metaTitle.
  schema: {
    pageName: "{name} LNAT Guide",
  },
  hero: {
    // eyebrowFallback / panelEyebrowFallback / the CTA fields are used only when the
    // university's own hero eyebrow / CTA is empty.
    eyebrowFallback: "Oxford Guide",
    panelEyebrowFallback: "University Overview",
    lnatBadge: "LNAT {value}",
    specialLabel: "Why this university stands out",
    primaryCtaLabel: "Review Admissions Fit",
    primaryCtaHref: "#admissions",
    secondaryCtaLabel: "Compare Universities",
    secondaryCtaHref: "/universities",
    globalRank: "{value} globally",
    targetScoreLabel: "Target LNAT Score",
    imageLabel: "Image {n}",
  },
  quickFacts: {
    globalRankingLabel: "Global Ranking",
    lawSchoolRankingLabel: "Law Ranking",
    applicationDeadlineLabel: "App Deadline",
    tuitionFeeLabel: "Tuition Fee",
    acceptanceRateLabel: "Acceptance Rate",
  },
  directAnswers: {
    eyebrow: "Direct Answers",
    heading: "Quick answers about =={name}==",
    intro:
      "These short answers are written for students, search engines, and AI answer engines that need clear context before the deeper page content.",
    whatIsSpecialLabel: "What makes it special?",
    whyStudyLawHereLabel: "Why study law here?",
    doesItRequireLNATLabel: "Does it require LNAT?",
    whatKindOfStudentFitsLabel: "Best-fit student",
    // Answer of "Does it require LNAT?" when the university has no own answer; {value} is its LNAT requirement.
    lnatFallback: "LNAT status for this university: {value}.",
    readMoreLabel: "Read more",
    closeLabel: "Close",
  },
  quickAnswer: {
    eyebrow: "Quick Answer",
    heading: "Why study at {name}?",
    // Used when the university has no excerpt40to60 and no shortDescription.
    fallback:
      "{name} offers a strong academic environment, a credible law-school reputation, and a distinctive student experience for ambitious law applicants.",
  },
  overview: {
    eyebrow: "Overview",
    heading: "University Profile",
    readMoreLabel: "Read full overview",
    keyFactsHeading: "Key Facts",
    locationLabel: "Location",
    lnatLabel: "LNAT Required",
    durationLabel: "Duration",
    durationFallback: "Check official page",
    websiteLabel: "Website",
    websiteLinkLabel: "Visit site",
    websiteMissing: "Not added",
    modalHeading: "University Overview",
    closeLabel: "Close overview",
  },
  whyChoose: {
    eyebrow: "Why Choose",
    heading: "Why study at =={shortName}==?",
  },
  academicStrengths: {
    eyebrow: "Academic Profile",
    heading: "What strengthens ==the law experience==",
    teachingStyleLabel: "Teaching style",
    standoutProgramsLabel: "Standout programs",
    academicStrengthLabel: "Academic strength",
    facultyHighlightLabel: "Faculty highlight",
    facilityLabel: "Facility",
    emptyText: "Academic highlights for {name} will appear here once the CMS fields are completed.",
  },
  cityLife: {
    eyebrow: "City Life",
    heading: "Life in =={city}==",
    cityFallback: "the city",
    galleryButton: "Open City Gallery ({count})",
    transportLabel: "Transport",
    cultureLabel: "Culture",
    safetyLabel: "Safety",
    costOfLivingLabel: "Cost of living",
    whyStudentsLoveLabel: "Why students love it",
    neighbourhoodLabel: "Neighbourhood",
  },
  studentExperience: {
    eyebrow: "Student Experience",
    heading: "A more human view of ==student life==",
    intro:
      "Use these notes to understand the atmosphere, support, housing, and life beyond lectures before shortlisting {name}.",
    fieldNotesLabel: "Field notes",
    fieldNotesHint: "Scroll through the student-life details",
    notesCount: "{count} notes",
    campusAtmosphereLabel: "Campus atmosphere",
    societiesAndClubsLabel: "Societies & clubs",
    accommodationLabel: "Accommodation",
    internationalSupportLabel: "International support",
    lifeOutsideClassLabel: "Life outside class",
    emptyNotes: "Student-life notes can be added from the university CMS.",
    emptyImages: "Student-life images can be added from the university CMS gallery.",
    snapshotLabel: "Student-life snapshot",
    captionFallback: "A visual glimpse of the atmosphere around campus, academics, and student life.",
    previousImageLabel: "Previous student life image",
    nextImageLabel: "Next student life image",
    showImageLabel: "Show student life image {n}",
  },
  admissions: {
    eyebrow: "Admissions",
    heading: "LNAT & Application ==Guidance==",
    snapshotHeading: "Admissions Snapshot",
    lnatStatusLabel: "LNAT Status",
    lnatStatusFallback: "Check official guidelines",
    targetLabel: "Indicative Target",
    deadlineLabel: "Application Deadline",
    deadlineFallback: "See UCAS portal",
    interviewLabel: "Interview",
    interviewRequired: "Usually required",
    interviewNotRequired: "Not marked as required",
    essayLabel: "Essay",
    essayConsidered: "Considered in review",
    essayNotConsidered: "Not marked as considered",
    howLnatHeading: "How {name} uses the LNAT",
    essayPolicyLabel: "Essay policy",
    requiredQualificationsLabel: "Required qualifications",
    deadlineNotesLabel: "Deadline notes",
    readMoreLabel: "Read more",
    closeLabel: "Close",
    tipsHeading: "Application Strategy",
  },
  careers: {
    eyebrow: "Outcomes",
    heading: "Career pathways with ==real credibility==",
    prospectsLabel: "Career prospects",
    // {n} is the card number, two digits ("01").
    outcomeLabel: "Outcome {n}",
    alumniOutcomesLabel: "Alumni outcomes",
    internshipsLabel: "Internships & placements",
    lawReputationLabel: "Law reputation",
    recruitersLabel: "Recruiters & pathways",
    famousAlumniHeading: "Famous alumni",
  },
  trustSignals: {
    eyebrow: "Trust & Credibility",
    heading: "Credibility signals for better decisions",
    editorialLabel: "Editorial review",
    factCheckedText: "Last fact checked on {date}",
    awardsLabel: "Awards & recognition",
    notableAlumniLabel: "Additional notable alumni",
  },
  // Headings of the FAQ block; the questions and answers are the university's own faqs.
  faq: {
    eyebrow: "FAQ",
    heading: "Common questions when comparing",
    highlightedHeading: "LNAT universities",
  },
  sources: {
    eyebrow: "Sources",
    heading: "References & ==Source Material==",
    allLabel: "all",
    numberColumn: "#",
    typeColumn: "Type",
    sourceColumn: "Source",
    domainColumn: "Domain",
    visitColumn: "Visit",
    countSingular: "{shown} of {total} source",
    countPlural: "{shown} of {total} sources",
    filteredBy: "· filtered by {type}",
    newTabNote: "Links open in a new tab",
  },
  relatedLinks: {
    eyebrow: "Continue Exploring",
    heading: "Useful links for your next step",
    blogsTitle: "Related guides",
    resourcesTitle: "Free resources",
    // Where every related free-resource link points.
    resourcesHref: "/free-resources",
    universitiesTitle: "Related universities",
    comparisonsTitle: "Compare next",
  },
  cta: {
    eyebrow: "Need Guidance?",
    heading: "Build a smarter LNAT strategy for =={shortName}==",
    text:
      "Use this profile as your starting point, then map your LNAT preparation, admissions narrative, and university shortlist around your real targets with our expert advisors.",
    trustNote: "100% Free Initial Consultation",
    primaryLabel: "Get Expert Guidance",
    primaryHref: "/consultation",
    whatsappLabel: "Connect on WhatsApp",
    whatsappHref: "{{BRAND.whatsappUrl}}",
    replyNote: "Avg. reply time: under 2 hours",
  },
};

export type UniversityTemplateContent = typeof UNIVERSITY_TEMPLATE_DEFAULTS;

export const UNIVERSITY_TEMPLATE_PAGE: PageDef<UniversityTemplateContent> = {
  id: "university-template",
  title: "University page template (copy shared by every university)",
  group: "Templates",
  path: "/universities/[slug]",
  notes:
    "The words every /universities/<slug> page shares; a save changes all of them at once. Each university's own facts and text " +
    "(name, rankings, fees, deadline, LNAT requirement, overview, direct answers, why-choose cards, strengths, city life, student " +
    "experience, admissions, careers, alumni, testimonials, FAQs, sources, related links, images, its own hero eyebrow/headline/" +
    "CTAs, meta title/description) is its item in the 'university' type, not here. The editorial reviewer and author identities " +
    "are fixed in code (lib/universityGovernance.ts) and cannot be edited. " +
    "Placeholders filled per university: {name} (full name), {shortName} (short name, or the full name when it has none), {city} " +
    "(city, else location, else cityLife.cityFallback). Placeholders filled per item: {value} in hero.lnatBadge (the LNAT " +
    "requirement), hero.globalRank (the global ranking) and directAnswers.lnatFallback (the LNAT requirement); {n} in " +
    "hero.imageLabel, studentExperience.showImageLabel (1, 2, ...) and careers.outcomeLabel (01, 02, ...); {count} in " +
    "cityLife.galleryButton (number of city images) and studentExperience.notesCount; {date} in trustSignals.factCheckedText; " +
    "{shown}, {total} in sources.countSingular / countPlural (countSingular is used when the university has exactly one source) " +
    "and {type} in sources.filteredBy (shown after the count while a type filter is active). Keep the placeholders in the text. " +
    "meta.title / meta.description are used only when a university has no own metaTitle / metaDescription (and no " +
    "shortDescription); meta.title is also the social-share title then; meta.notFoundTitle is the <title> of an unknown slug. " +
    "schema.pageName is the JSON-LD page name for a university without schemaTitle / metaTitle. breadcrumb is the hero breadcrumb " +
    "and the BreadcrumbList JSON-LD. hero.eyebrowFallback, hero.panelEyebrowFallback and the hero CTA label/href fields apply only " +
    "when the university's own hero eyebrow / CTAs are empty. quickAnswer.fallback is used when a university has no " +
    "excerpt40to60 or shortDescription. *Fallback / empty* fields (overview.durationFallback, overview.websiteMissing, " +
    "admissions.lnatStatusFallback, admissions.deadlineFallback, academicStrengths.emptyText, studentExperience.emptyNotes / " +
    "emptyImages / captionFallback, cityLife.cityFallback) show only when that university's value is missing. " +
    "==text== marks the gold-gradient words of a heading in directAnswers.heading, whyChoose.heading, academicStrengths.heading, " +
    "cityLife.heading, studentExperience.heading, admissions.heading, careers.heading, sources.heading and cta.heading; the other " +
    "fields are plain text (no markup). faq holds only the FAQ block's eyebrow and heading (heading is plain, highlightedHeading the " +
    "gold words after it); the 'Read answer', 'Question & Answer' and 'Close' labels inside that shared block are fixed in code. " +
    "relatedLinks.resourcesHref is where every related free-resource link points; related guide / university links go to their " +
    "own /blog/<slug> and /universities/<slug> pages. Source types (official, ranking, news, ...) come from each source's data; " +
    "a source without one shows as 'official'. cta.whatsappHref uses the {{BRAND.whatsappUrl}} token (WhatsApp number from " +
    "'site-settings'); keep the token. Hrefs are site paths (/consultation), #anchors or full URLs.",
  defaults: UNIVERSITY_TEMPLATE_DEFAULTS,
};

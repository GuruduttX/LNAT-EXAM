import { Blog } from "@/models/Blog";
import { Category } from "@/models/Category";
import { FAQ } from "@/models/FAQ";
import { Resource } from "@/models/Resource";
import { University } from "@/models/University";
import { faqCategories, lnatStatuses } from "@/types/backend.types";
import { UNIVERSITY_AUTHOR, UNIVERSITY_REVIEWER } from "@/lib/universityGovernance";
import { htmlProblems, stripHtml } from "./html";
import { modelType } from "./modelType";
import type { ContentType, Doc } from "./types";

/*
  The database-backed sections of lnatexamindia.com as MCP content types: the
  same Mongo collections the admin panel edits, through the same models.
*/

/** Same author the admin panel's blog editor locks every post to. */
const BLOG_AUTHOR = { name: "Mr. Alastair Murray", role: "LNAT Mentor" };

const isPublished = (d: Doc | null) => d?.status === "published";
const str = (v: unknown) => (typeof v === "string" ? v : "");
const today = () => new Date().toISOString();

const IMAGE_RULE = "Images are https URLs (upload_image gives one).";
const FACTS_RULE =
  "Exam and admissions facts (dates, fees, scores, rankings, acceptance rates, deadlines) must come from an official source (LNAT, UCAS, " +
  "the university); never guess them. Never write or invent student reviews, testimonials, results or quotes.";

/* ── Blog posts ─────────────────────────────────────────────────── */

export function blogType(): ContentType {
  return modelType({
    key: "blog",
    label: "Blog posts (/blog/<slug>)",
    model: () => Blog,
    titleField: "title",
    hasSlug: true,
    summaryFields: ["category", "primaryCategorySlug", "isCornerstone", "publishedAt"],
    lockedFields: ["author"],
    pathOf: (d) => (isPublished(d) && d.slug ? `/blog/${d.slug}` : null),
    description:
      "Blog articles, the same posts as the admin panel's blog editor, public at /blog/<slug> once status is 'published' and listed on " +
      "/blog, the topic hub of their primaryCategorySlug and (cornerstone posts) the home page. Fields: title (required), slug (lowercase " +
      "words joined by hyphens; made from the title when left out; unique), category (required display label, e.g. 'LNAT Preparation'), " +
      "primaryCategorySlug (slug of the topic hub the post belongs to; list_items type 'topic'), excerpt (required; card summary), tldr " +
      "(40–60 words, shown at the top), keyTakeaways[] (strings), image (required cover image URL), alt (required alt text of the cover), " +
      "heroImage {url, alt, caption, credit, width, height, category:'hero'} (optional; defaults to image/alt), content (required: the " +
      "article body as HTML — h2, h3, p, ul, ol, li, strong, em, a, table, blockquote, img; h2/h3 build the table of contents; no scripts, " +
      "iframes or event handlers), faqs[{question, answer}] (answers may be simple HTML; shown under the post and as FAQ schema; the admin " +
      "requires at least 3 before publishing), sources[] (URLs or citations), relatedPostSlugs[], isCornerstone (boolean: featured first), " +
      "meta {title, description} (required: search snippet), structuredData {title, description} (optional schema overrides), " +
      "freshnessReviewDue (date 'YYYY-MM-DD'), wordCountTarget (number), status ('draft' | 'published'), publishedAt (ISO date; set " +
      "automatically on first publish). readTime and wordCount are worked out from content. The author is fixed by the site (" +
      `${BLOG_AUTHOR.name}, ${BLOG_AUTHOR.role}) and cannot be changed here. New posts start as drafts unless status 'published' is sent. ` +
      "update_item: each field sent replaces the stored value whole (send the whole meta object, faqs list, ...). Changing the slug moves " +
      `the post and the old URL then shows 404: say so first and mention links to it. ${IMAGE_RULE} ${FACTS_RULE}`,
    prepare(body, existing) {
      if (!existing) {
        body.author = { ...BLOG_AUTHOR };
        const title = str(body.title);
        const meta = (body.meta && typeof body.meta === "object" ? body.meta : {}) as Doc;
        body.meta = { title: str(meta.title) || title, description: str(meta.description) || str(body.excerpt) };
      }
      if (typeof body.image === "string" && body.image && !body.heroImage && !(existing?.heroImage as Doc | undefined)?.url) {
        body.heroImage = { url: body.image, alt: str(body.alt) || str(existing?.alt) || `${str(body.title) || str(existing?.title)} hero image`, category: "hero" };
      }
      if (typeof body.content === "string") {
        const words = stripHtml(body.content).split(" ").filter(Boolean).length;
        body.wordCount = words;
        body.readTime = words > 0 ? Math.max(1, Math.ceil(words / 220)) : 1;
      } else if (!existing) {
        body.readTime = 1;
      }
      const willPublish = body.status === "published" || (body.status === undefined && existing?.status === "published");
      if (willPublish && !body.publishedAt && !existing?.publishedAt) body.publishedAt = today();
    },
    check(d) {
      const faqs = Array.isArray(d.faqs) ? (d.faqs as Doc[]) : [];
      return [
        ...htmlProblems("content", d.content),
        ...faqs.flatMap((f, i) => htmlProblems(`faqs[${i}].answer`, f?.answer)),
      ];
    },
    refreshPaths: (before, after) => [
      "/blog",
      "/",
      ...[before, after].flatMap((d) => (d?.slug ? [`/blog/${d.slug}`] : [])),
      ...[before, after].flatMap((d) => (d?.primaryCategorySlug ? [`/topics/${d.primaryCategorySlug}`] : [])),
    ],
  });
}

/* ── Universities ───────────────────────────────────────────────── */

export function universityType(): ContentType {
  return modelType({
    key: "university",
    label: "Universities (/universities/<slug>)",
    model: () => University,
    titleField: "name",
    hasSlug: true,
    summaryFields: ["country", "city", "lnatRequirement", "featured"],
    lockedFields: ["author", "reviewedBy", "mentors"],
    pathOf: (d) => (isPublished(d) && d.slug ? `/universities/${d.slug}` : null),
    description:
      "University guides, the same records as the admin panel's university editor, public at /universities/<slug> once status is " +
      "'published' and listed on /universities (and, when featured, on the home page). A university has many fields; ALWAYS get_item an " +
      "existing published university first to see every field's exact shape. Main fields: name (required), slug (made from name when left " +
      "out), shortName, location, locationLabel, city, region, country, image (card image URL), cardImage {url, alt, ...}, established, " +
      `lnatRequirement (${lnatStatuses.join(" | ")}), shortDescription, excerpt40to60, overview (HTML: p, h3, ul, li, strong, a), ` +
      "globalRanking, nationalRanking, lawSchoolRanking, tuitionFee, applicationDeadline, acceptanceRate, courseDuration, intake, " +
      "officialWebsite, metaTitle, metaDescription, schemaTitle, schemaDescription, llmsSummary, featured (boolean: home page), " +
      "hero {eyebrow, headline, subheadline, primaryCTA {label, href, type}, secondaryCTA, carouselImages[{url, alt, caption, credit, " +
      "category}]}, gallery {campusImages[], cityLifeImages[], studentLifeImages[], academicImages[]} (each image {url, alt, ...}), " +
      "directAnswers {whatIsSpecial, whyStudyLawHere, doesItRequireLNAT, whatKindOfStudentFits}, whyBestSummary, " +
      "whyChooseThisUniversity[{title, description, iconName}], strengths {...}, courses[{name, ucasCode, durationYears, structure, " +
      "yearAbroadNote, languageRequirementNote}], admissionsStats {...}, interview {...}, collegesForLaw[], indianEligibility {...}, " +
      "feesForIndians {...}, scholarships[], testCentresInIndia {...}, applicationTimeline[{step, date, note}], cityLife {...}, " +
      "studentExperience {...}, admissions {...}, careers {...}, moneyFunnel {...}, famousAlumni[{name, designation}], notableAlumni[], " +
      "awardsAndRecognition[], faqs[{question, answer}], relatedBlogs[] (blog slugs), relatedResources[], relatedUniversities[] " +
      "(university slugs), comparisonLinks[{label, href}], sourceReferences[{label, url, type}], factCitations[{claim, sourceName, " +
      "sourceUrl, dateVerified}], lastFactCheckedAt (date), primaryCategorySlug and relatedCategorySlugs (topic hub slugs), status. " +
      "Publishing needs location, image, country, established, lnatRequirement, shortDescription, overview, globalRanking, tuitionFee, " +
      "applicationDeadline and acceptanceRate (drafts may leave them empty). The author, reviewer and mentors are fixed by the site " +
      `(author ${UNIVERSITY_AUTHOR.name}, reviewer ${UNIVERSITY_REVIEWER.name}) and cannot be changed here. testimonials[] must only hold ` +
      "real, consented quotes supplied by the user. update_item: each top-level field sent replaces the stored value whole (send the " +
      "complete hero, gallery, faqs, ... object or list). Changing the slug moves the page and the old URL then shows 404: say so first. " +
      `${IMAGE_RULE} ${FACTS_RULE}`,
    prepare(body) {
      body.author = { ...UNIVERSITY_AUTHOR };
      body.reviewedBy = { ...UNIVERSITY_REVIEWER };
      delete body.mentors;
    },
    check: (d) => htmlProblems("overview", d.overview),
    refreshPaths: (before, after) => [
      "/universities",
      "/",
      "/topics/[slug]",
      ...[before, after].flatMap((d) => (d?.slug ? [`/universities/${d.slug}`] : [])),
    ],
  });
}

/* ── Topic hubs ─────────────────────────────────────────────────── */

export function topicType(): ContentType {
  return modelType({
    key: "topic",
    label: "Topic hubs (/topics/<slug>)",
    model: () => Category,
    titleField: "name",
    hasSlug: true,
    summaryFields: ["primaryKeyword", "parentCategorySlug", "postOrder"],
    pathOf: (d) => (isPublished(d) && d.slug ? `/topics/${d.slug}` : null),
    description:
      "Topic hubs (the admin panel's 'Categories'), public at /topics/<slug> once published and listed on /topics and the blog archive. " +
      "A hub gathers blog posts and universities around one theme. Fields: name (required), slug (made from name when left out), " +
      "primaryKeyword (required), intro (required, plain text paragraph), topicDefinition (required, one-sentence definition), " +
      "parentCategorySlug, heroImage {url, alt, caption, credit, width, height, category}, metaTitle and metaDescription (required: " +
      "search snippet), featuredPostSlugs[] and featuredUniversitySlugs[] (slugs from list_items 'blog' / 'university', in display order), " +
      "subtopics[{title, description, postSlugs[], universitySlugs[]}], faqs[{question, answer}], relatedCategorySlugs[], cta {label, href, " +
      "type 'primary'|'secondary'}, postOrder ('curated' | 'recent' | 'popular'), lastUpdated (date), status ('draft' | 'published'). " +
      "A blog post joins a hub through its own primaryCategorySlug. The home page shows the hubs listed in the 'home' page's " +
      "topicHubSlugs. update_item: each field sent replaces the stored value whole. Changing the slug moves the hub and the old URL then " +
      `shows 404; posts pointing at it by primaryCategorySlug must be updated too. ${IMAGE_RULE}`,
    prepare(body) {
      if (body.lastUpdated === undefined) body.lastUpdated = today();
    },
    refreshPaths: (before, after) => [
      "/topics",
      "/blog",
      "/",
      ...[before, after].flatMap((d) => (d?.slug ? [`/topics/${d.slug}`] : [])),
    ],
  });
}

/* ── Free resources ─────────────────────────────────────────────── */

const RESOURCE_ICONS = ["BookOpen", "FileText", "Target", "CheckSquare", "Calendar", "PenTool"];

export function resourceType(): ContentType {
  return modelType({
    key: "resource",
    label: "Free resources (downloads on /free-resources)",
    model: () => Resource,
    titleField: "title",
    hasSlug: true,
    summaryFields: ["category", "fileFormat"],
    pathOf: (d) => (isPublished(d) ? "/free-resources" : null),
    description:
      "Free downloadable resources (PDFs) listed on /free-resources once published; visitors leave their details to download. Fields: " +
      "title (required), slug (made from title when left out), category (required display label, used as a filter), primaryCategorySlug " +
      "(topic hub slug), shortDescription (required, card text), description (required), iconName (" +
      `${RESOURCE_ICONS.join(" | ")}; default FileText), fileUrl (required: https URL of the PDF — upload_file copies a PDF from a ` +
      "public link onto the site's storage; for a file on the user's device send them to the admin panel's resource form), " +
      "fileFormat (e.g. 'pdf'), fileBytes (number), downloadLabel (default 'Download PDF'), tags[], relatedBlogSlugs[], " +
      "relatedUniversitySlugs[], relatedCategorySlugs[], metaTitle, metaDescription, status ('draft' | 'published'). update_item: each " +
      "field sent replaces the stored value whole.",
    check: (d) =>
      d.iconName && !RESOURCE_ICONS.includes(String(d.iconName)) ? [`iconName must be one of: ${RESOURCE_ICONS.join(", ")}.`] : [],
    refreshPaths: () => ["/free-resources", "/"],
  });
}

/* ── FAQ entries (/faq) ─────────────────────────────────────────── */

export function faqType(): ContentType {
  return modelType({
    key: "faq",
    label: "FAQ entries (/faq)",
    model: () => FAQ,
    titleField: "question",
    hasSlug: false,
    summaryFields: ["category"],
    pathOf: (d) => (d.status === "draft" ? null : "/faq"),
    description:
      "Questions and answers stored in the database and shown on /faq (grouped by category) together with the page's own built-in list " +
      "(the 'page' item 'faq' holds that list and the page's copy). Fields: category (required: " +
      `${faqCategories.map((c) => `'${c}'`).join(", ")}), question (required), answer (required; may be simple HTML: p, ul, li, strong, ` +
      "a), sourceUrl (official source link), lastUpdated (date), status ('draft' | 'published'; entries without a status are public). " +
      `New entries start as drafts unless status 'published' is sent. ${FACTS_RULE}`,
    prepare(body) {
      if (body.answer !== undefined || body.question !== undefined) body.lastUpdated ??= today();
    },
    check: (d) => htmlProblems("answer", d.answer),
    refreshPaths: () => ["/faq"],
  });
}

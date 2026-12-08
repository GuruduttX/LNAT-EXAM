import dynamic from "next/dynamic";
import type { Metadata } from "next";
import localFont from "next/font/local";

import HomeHero from "@/components/Home/Homehero";
import type { FeaturedUniversityCardData } from "@/components/Home/FeaturedUniversities/UniversityGrid";
import type { HomeTopicHubCardData } from "@/components/Home/TopicHubsPreview";
import type { ICategorySubtopic } from "@/types/backend.types";
import { getFeaturedUniversities } from "@/services/universityService";
import { getPublishedCategoriesBySlugs } from "@/services/categoryService";
import { createHomePageSchema } from "@/lib/homePageSchema";
import { getSiteUrl } from "@/lib/siteUrl";
import { getPageContent } from "@/lib/pages/getPageContent";
import { HOME_PAGE } from "./content";
import HowWePrepare from "@/components/Home/HowWePrepare";
import MeetYourMentor from "@/components/Home/MeetYourMentor";
import FreeResourcesIndex from "@/components/Home/FreeResourcesIndex";

const TrustedUniversities = dynamic(
  () => import("@/components/Home/Trusteduniversities"),
);
const LNATOverview = dynamic(() => import("@/components/Home/LNATOverview"));
const ExamPattern = dynamic(
  () => import("@/components/Home/ExamPattern/ExamPattern"),
);
const LNATTimeline = dynamic(
  () => import("@/components/Home/TimeLine/LNATTimeline"),
);
const FeaturedUniversities = dynamic(
  () => import("@/components/Home/FeaturedUniversities/FeaturedUniversities"),
);
const TopicHubsPreview = dynamic(
  () => import("@/components/Home/TopicHubsPreview"),
);
const WhyChooseUs = dynamic(() => import("@/components/Home/WhyChooseUs"));
const ProgrammesPreview = dynamic(
  () => import("@/components/Home/ProgrammesPreview"),
);
const PreparationProcess = dynamic(
  () => import("@/components/Home/PreparationProcess"),
);
const WhoWeHelp = dynamic(() => import("@/components/Home/WhoWeHelp"));
const MentorPreview = dynamic(() => import("@/components/Home/MentorPreview"));
const FAQPreview = dynamic(() => import("@/components/Home/FAQPreview"));
const FinalCTA = dynamic(() => import("@/components/Home/FinalCTA"));

// Declared here rather than in the root layout so its preload hints are only
// emitted on the homepage, the one route whose sections use Poppins.
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/poppins-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-poppins",
});

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent(HOME_PAGE);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: getSiteUrl(),
    },
    openGraph: {
      type: "website",
      url: getSiteUrl(),
      title: meta.title,
      description: meta.description,
      siteName: "LNAT Exam India",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function Home() {
  const c = await getPageContent(HOME_PAGE);
  const [universityDocuments, topicHubDocuments] = await Promise.all([
    getFeaturedUniversities(6),
    getPublishedCategoriesBySlugs(c.topicHubSlugs),
  ]);
  const universities = universityDocuments.map(
    (university): FeaturedUniversityCardData => ({
      id: university._id.toString(),
      slug: university.slug,
      name: university.name,
      location:
        university.locationLabel ||
        [university.city || university.location, university.country]
          .filter(Boolean)
          .join(", "),
      description:
        university.excerpt40to60 ||
        university.shortDescription ||
        `Explore admissions guidance for ${university.name}.`,
      imageUrl: university.cardImage?.url || university.image,
      ranking:
        university.lawSchoolRanking ||
        university.globalRanking ||
        university.nationalRanking,
      lnatRequired: university.lnatRequirement === "Required",
    }),
  );
  const topicHubs = topicHubDocuments.slice(0, 4).map(
    (category): HomeTopicHubCardData => {
      const guideSlugs = new Set([
        ...(category.featuredPostSlugs || []),
        ...(category.subtopics || []).flatMap(
          (subtopic: ICategorySubtopic) => subtopic.postSlugs || [],
        ),
      ]);
      const universitySlugs = new Set([
        ...(category.featuredUniversitySlugs || []),
        ...(category.subtopics || []).flatMap(
          (subtopic: ICategorySubtopic) => subtopic.universitySlugs || [],
        ),
      ]);

      return {
        slug: category.slug,
        name: category.name,
        primaryKeyword: category.primaryKeyword,
        topicDefinition: category.topicDefinition,
        subtopicCount: category.subtopics?.length || 0,
        guideCount: guideSlugs.size,
        universityCount: universitySlugs.size,
      };
    },
  );
  const structuredData = createHomePageSchema(universities, c.faqPreview.faqs);

  return (
    <main>
      {/* Set on :root, not <main>: ExamPattern's global `*` rule reads this
          variable for the navbar and footer too. */}
      <style
        dangerouslySetInnerHTML={{
          __html: `:root{--font-poppins:${poppins.style.fontFamily}}`,
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeHero content={c.hero} />
      <TrustedUniversities content={c.trustedUniversities} />
      <LNATOverview content={c.overview} />
      <HowWePrepare content={c.howWePrepare} />
      <FreeResourcesIndex content={c.freeResources} />
      <MeetYourMentor content={c.mentor} />
      <ExamPattern content={c.examPattern} />
      <LNATTimeline content={c.timeline} />
      <FeaturedUniversities universities={universities} content={c.featuredUniversities} />
      <TopicHubsPreview topicHubs={topicHubs} content={c.topicHubs} />
      <WhyChooseUs content={c.whyChooseUs} />
      <FAQPreview content={c.faqPreview} />
      <FinalCTA content={c.finalCta} />
    </main>
  );
}
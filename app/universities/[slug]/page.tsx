import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getPublishedUniversitySlugs,
  getUniversityBySlug,
} from "@/services/universityService";
import { IUniversity } from "@/types/backend.types";
import UniversityHero from "@/components/universities/detail/UniversityHero";
import UniversityOverview from "@/components/universities/detail/UniversityOverview";
import UniversityWhyChoose from "@/components/universities/detail/UniversityWhyChoose";
import UniversityCityLife from "@/components/universities/detail/UniversityCityLife";
import UniversityAdmissions from "@/components/universities/detail/UniversityAdmissions";
import UniversityCareers from "@/components/universities/detail/UniversityCareers";
import FAQSection from "@/components/universities/FAQSection";
import UniversitySources from "@/components/universities/detail/UniversitySources";
import UniversityFinalCTA from "@/components/universities/detail/UniversityFinalCTA";
import UniversityQuickFacts from "@/components/universities/detail/UniversityQuickFacts";
import UniversityDirectAnswers from "@/components/universities/detail/UniversityDirectAnswers";
import UniversityAcademicStrengths from "@/components/universities/detail/UniversityAcademicStrengths";
import UniversityStudentExperience from "@/components/universities/detail/UniversityStudentExperience";
import UniversityTrustSignals from "@/components/universities/detail/UniversityTrustSignals";
import UniversityRelatedLinks from "@/components/universities/detail/UniversityRelatedLinks";
import { createUniversityPageSchema } from "@/lib/universityPageSchema";
import { getSiteUrl } from "@/lib/siteUrl";
import { isPlainObject } from "@/lib/pages/content";
import { getPageContent } from "@/lib/pages/getPageContent";
import { plain } from "@/lib/pages/rich";
import {
  UNIVERSITY_TEMPLATE_PAGE,
  type UniversityTemplateContent,
} from "./content";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = await getPublishedUniversitySlugs();

  return slugs.map((slug) => ({ slug }));
}

/**
 * The template copy (./content.ts, editable through the CMS) with this
 * university's {name}, {shortName} and {city} placeholders filled in. Per-item
 * placeholders ({value}, {n}, {count}, ...) are left for the components.
 */
function forUniversity(
  t: UniversityTemplateContent,
  university: Pick<IUniversity, "name" | "shortName" | "city" | "location">,
): UniversityTemplateContent {
  const values: Record<string, string> = {
    name: university.name,
    shortName: university.shortName || university.name,
    city: university.city || university.location || t.cityLife.cityFallback,
  };
  const walk = (v: unknown): unknown => {
    if (typeof v === "string")
      return v.replace(
        /(?<!\{)\{(\w+)\}(?!\})/g,
        (m, k: string) => values[k] ?? m,
      );
    if (Array.isArray(v)) return v.map(walk);
    if (isPlainObject(v))
      return Object.fromEntries(
        Object.entries(v).map(([k, x]) => [k, walk(x)]),
      );
    return v;
  };
  return walk(t) as UniversityTemplateContent;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [university, template] = await Promise.all([
    getUniversityBySlug(slug),
    getPageContent(UNIVERSITY_TEMPLATE_PAGE),
  ]);
  const canonicalUrl = `${getSiteUrl()}/universities/${slug}`;

  if (!university) {
    return {
      title: plain(template.meta.notFoundTitle),
    };
  }

  const t = forUniversity(template, university);

  return {
    title: university.metaTitle || plain(t.meta.title),
    description:
      university.metaDescription ||
      university.shortDescription ||
      plain(t.meta.description),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      title: university.metaTitle || plain(t.meta.title),
      description:
        university.metaDescription ||
        university.shortDescription ||
        plain(t.meta.description),
      images: [
        university.hero?.carouselImages?.[0]?.url ||
          university.cardImage?.url ||
          university.image,
      ],
    },
  };
}

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6 text-center md:text-start">
        {eyebrow ? (
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b08d4f]">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#0e1b2a] md:text-4xl text-center md:text-start">
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export default async function UniversityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const universityDocument = await getUniversityBySlug(slug);
  if (!universityDocument || universityDocument.status !== "published") {
    notFound();
  }

  const university = JSON.parse(
    JSON.stringify(universityDocument),
  ) as IUniversity;
  const t = forUniversity(
    await getPageContent(UNIVERSITY_TEMPLATE_PAGE),
    university,
  );
  const structuredData = createUniversityPageSchema(university, {
    homeLabel: plain(t.breadcrumb.homeLabel),
    homeHref: t.breadcrumb.homeHref,
    universitiesLabel: plain(t.breadcrumb.universitiesLabel),
    universitiesHref: t.breadcrumb.universitiesHref,
    pageName: plain(t.schema.pageName),
  });
  return (
    <main className="min-h-screen w-full max-w-full overflow-x-clip bg-[#fbfaf7] text-[#0e1b2a]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <UniversityHero
        university={university}
        content={t.hero}
        breadcrumb={t.breadcrumb}
      />
      {/* <section className="border-y border-[#e3ddd1] bg-white/70">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 py-10 md:grid-cols-2 xl:grid-cols-5">
          <StatCard
            icon={Globe2}
            label="Global Ranking"
            value={university.globalRanking}
          />
          <StatCard
            icon={Trophy}
            label="Law Ranking"
            value={university.lawSchoolRanking}
          />
          <StatCard
            icon={Calendar}
            label="Application Deadline"
            value={university.applicationDeadline}
          />
          <StatCard
            icon={GraduationCap}
            label="Tuition Fee"
            value={university.tuitionFee}
          />
          <StatCard
            icon={Users}
            label="Acceptance Rate"
            value={university.acceptanceRate}
          />
        </div>
      </section> */}
      <UniversityQuickFacts
        university={{
          globalRanking: university.globalRanking,
          lawSchoolRanking: university.lawSchoolRanking,
          applicationDeadline: university.applicationDeadline,
          tuitionFee: university.tuitionFee,
          acceptanceRate: university.acceptanceRate,
        }}
        content={t.quickFacts}
      />
      <UniversityDirectAnswers
        university={{
          name: university.name,
          lnatRequirement: university.lnatRequirement,
          directAnswers: university.directAnswers,
        }}
        content={t.directAnswers}
      />
      <Section eyebrow={t.quickAnswer.eyebrow} title={t.quickAnswer.heading}>
        <div className="max-w-4xl">
          <p className="text-lg leading-8 text-slate-700 text-center md:text-start">
            {university.excerpt40to60 ||
              university.shortDescription ||
              t.quickAnswer.fallback}
          </p>
        </div>
      </Section>

      <UniversityOverview university={university} content={t.overview} />

      <UniversityWhyChoose
        university={{
          name: university.name,
          shortName: university.shortName,
          whyChooseThisUniversity: university.whyChooseThisUniversity,
        }}
        content={t.whyChoose}
      />

      <UniversityAcademicStrengths
        university={{
          name: university.name,
          strengths: university.strengths,
        }}
        content={t.academicStrengths}
      />

      <UniversityCityLife
        university={{
          city: university.city,
          location: university.location,
          cityLife: university.cityLife,
          gallery: {
            cityLifeImages: university.gallery?.cityLifeImages,
          },
        }}
        content={t.cityLife}
      />

      <UniversityStudentExperience
        university={{
          name: university.name,
          studentExperience: university.studentExperience,
          gallery: {
            studentLifeImages: university.gallery?.studentLifeImages,
            academicImages: university.gallery?.academicImages,
          },
        }}
        content={t.studentExperience}
      />

      <UniversityAdmissions
        university={{
          name: university.name,
          lnatRequirement: university.lnatRequirement,
          applicationDeadline: university.applicationDeadline,
          admissions: university.admissions,
        }}
        content={t.admissions}
      />

      <UniversityCareers
        university={{
          careers: university.careers,
          famousAlumni: university.famousAlumni,
          notableAlumni: university.notableAlumni,
        }}
        content={t.careers}
      />

      <UniversityTrustSignals
        university={{
          reviewedBy: university.reviewedBy,
          lastFactCheckedAt: university.lastFactCheckedAt,
          awardsAndRecognition: university.awardsAndRecognition,
          notableAlumni: university.notableAlumni,
          testimonials: university.testimonials,
        }}
        content={t.trustSignals}
      />

      <FAQSection
        faqItems={university.faqs}
        eyebrow={t.faq.eyebrow}
        heading={t.faq.heading}
        highlightedHeading={t.faq.highlightedHeading}
      />

      <UniversitySources
        university={{
          sourceReferences: university.sourceReferences,
        }}
        content={t.sources}
      />

      <UniversityRelatedLinks
        university={{
          relatedBlogs: university.relatedBlogs,
          relatedResources: university.relatedResources,
          relatedUniversities: university.relatedUniversities,
          comparisonLinks: university.comparisonLinks,
        }}
        content={t.relatedLinks}
      />

      <UniversityFinalCTA
        university={{
          name: university.name,
          shortName: university.shortName,
        }}
        content={t.cta}
      />
    </main>
  );
}

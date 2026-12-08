import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import connectDB from "@/lib/db";
import { Blog } from "@/models/Blog";
import { University } from "@/models/University";
import {
  getCategoryBySlug,
  getPublishedCategorySlugs,
} from "@/services/categoryService";
import { IBlog, ICategory, IUniversity } from "@/types/backend.types";
import TopicHubHero from "@/components/Topic/TopicHubHero";
import { createTopicHubPageSchema } from "@/lib/topicHubPageSchema";
import TopicOverviewSection from "@/components/Topic/TopicOverviewSection";
import BlogArchiveGrid from "@/components/BlogArchive/BlogArchiveGrid";
import RelatedUniversities from "@/components/Topic/RelatedUniversities";
import TopicSubtopicSections from "@/components/Topic/TopicSubtopicSections";
import TopicFAQSection from "@/components/Topic/TopicFAQSection";
import TopicFinalCTA from "@/components/Topic/TopicFinalCTA";
import { getPageContent } from "@/lib/pages/getPageContent";
import { plain, rich } from "@/lib/pages/rich";
import { TOPIC_TEMPLATE_PAGE } from "./content";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

interface TopicHubContent {
  posts: IBlog[];
  universities: IUniversity[];
  siblingCategories: ICategory[];
  subtopicSections: Array<{
    title: string;
    description?: string;
    posts: IBlog[];
    universities: IUniversity[];
  }>;
}

export async function generateStaticParams() {
  const slugs = await getPublishedCategorySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    const { meta } = await getPageContent(TOPIC_TEMPLATE_PAGE);
    return {
      title: plain(meta.notFoundTitle),
    };
  }

  return {
    title: category.metaTitle,
    description: category.metaDescription,
    alternates: {
      canonical: `/topics/${category.slug}`,
    },
    robots: {
      index: category.status === "published",
      follow: true,
    },
    openGraph: {
      type: "website",
      title: category.metaTitle,
      description: category.metaDescription,
      images: category.heroImage?.url ? [category.heroImage.url] : undefined,
    },
  };
}

async function getTopicContent(category: ICategory): Promise<TopicHubContent> {
  await connectDB();

  const featuredPostSlugs = category.featuredPostSlugs || [];
  const featuredUniversitySlugs = category.featuredUniversitySlugs || [];
  const subtopicPostSlugs = (category.subtopics || []).flatMap(
    (subtopic) => subtopic.postSlugs || [],
  );
  const subtopicUniversitySlugs = (category.subtopics || []).flatMap(
    (subtopic) => subtopic.universitySlugs || [],
  );

  const allPostSlugs = Array.from(
    new Set([...featuredPostSlugs, ...subtopicPostSlugs]),
  );
  const allUniversitySlugs = Array.from(
    new Set([...featuredUniversitySlugs, ...subtopicUniversitySlugs]),
  );

  const [posts, universities, siblingCategories] = await Promise.all([
    allPostSlugs.length
      ? Blog.find({
          slug: { $in: allPostSlugs },
          status: "published",
        })
          .select(
            "title slug image alt excerpt heroImage featuredImage readTime publishedAt category isCornerstone",
          )
          .lean()
      : [],
    allUniversitySlugs.length
      ? University.find({
          slug: { $in: allUniversitySlugs },
          status: "published",
        })
          .select(
            "name slug image cardImage shortDescription excerpt40to60 country city globalRanking lnatRequirement",
          )
          .lean()
      : [],
    category.relatedCategorySlugs?.length
      ? (
          await Promise.all(
            category.relatedCategorySlugs.map((slug) => getCategoryBySlug(slug)),
          )
        ).filter(Boolean)
      : [],
  ]);

  const orderedPosts = featuredPostSlugs
    .map((slug) => posts.find((post) => post.slug === slug))
    .filter(Boolean) as IBlog[];
  const orderedUniversities = featuredUniversitySlugs
    .map((slug) => universities.find((university) => university.slug === slug))
    .filter(Boolean) as IUniversity[];

  const subtopicSections = (category.subtopics || []).map((subtopic) => ({
    title: subtopic.title,
    description: subtopic.description,
    posts: (subtopic.postSlugs || [])
      .map((slug) => posts.find((post) => post.slug === slug))
      .filter(Boolean) as IBlog[],
    universities: (subtopic.universitySlugs || [])
      .map((slug) => universities.find((university) => university.slug === slug))
      .filter(Boolean) as IUniversity[],
  }));

  return {
    posts: orderedPosts,
    universities: orderedUniversities,
    siblingCategories: siblingCategories as ICategory[],
    subtopicSections,
  };
}

export default async function TopicHubPage({ params }: PageProps) {
  const { slug } = await params;
  const [c, categoryDocument] = await Promise.all([
    getPageContent(TOPIC_TEMPLATE_PAGE),
    getCategoryBySlug(slug),
  ]);

  if (!categoryDocument || categoryDocument.status !== "published") {
    notFound();
  }

  const category = JSON.parse(JSON.stringify(categoryDocument)) as ICategory;
  const topicContent = JSON.parse(
    JSON.stringify(await getTopicContent(category)),
  ) as TopicHubContent;
  const { posts, universities, siblingCategories, subtopicSections } =
    topicContent;
  const structuredData = createTopicHubPageSchema(category, {
    posts,
    universities,
  });

  return (
    <main className="min-h-screen bg-[#fbfaf7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <TopicHubHero
        content={c.hero}
        category={category}
        stats={{
          posts: posts.length,
          universities: universities.length,
          subtopicSections: subtopicSections.length,
        }}
      />

      <TopicOverviewSection content={c.overview} intro={category.intro} />

      <BlogArchiveGrid blogs={posts} />

      <RelatedUniversities
        content={c.relatedUniversities}
        universities={universities}
      />

      <TopicSubtopicSections
        content={c.subtopics}
        subtopics={subtopicSections}
      />

      <TopicFAQSection content={c.faq} faqItems={category.faqs} />

      {siblingCategories.length ? (
        <section className="px-6 pb-12">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b08d4f]">
                {c.relatedTopics.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0e1b2a]">
                {rich(c.relatedTopics.heading)}
              </h2>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {siblingCategories.map((relatedCategory) => (
                <Link
                  key={relatedCategory.slug}
                  href={`/topics/${relatedCategory.slug}`}
                  className="rounded-full border border-[#d9d2c4] bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-[#b08d4f] hover:text-[#0e1b2a]"
                >
                  {relatedCategory.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <TopicFinalCTA content={c.finalCta} />
    </main>
  );
}

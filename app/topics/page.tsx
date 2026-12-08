import type { Metadata } from "next";

import FAQSection from "@/components/universities/FAQSection";
import TopicsArchiveSection from "@/components/Topic/TopicsArchiveSection";
import TopicsArchiveHero from "@/components/Topic/TopicsArchiveHero";
import TopicsEnquiryCTA from "@/components/Topic/TopicsEnquiryCTA";
import TopicsKnowledgeMap from "@/components/Topic/TopicsKnowledgeMap";
import { createBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { getPublishedCategories } from "@/services/categoryService";
import { ICategory } from "@/types/backend.types";
import { getPageContent } from "@/lib/pages/getPageContent";
import { plain } from "@/lib/pages/rich";
import { TOPICS_INDEX_PAGE } from "./content";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent(TOPICS_INDEX_PAGE);
  return {
    title: plain(meta.title),
    description: plain(meta.description),
    alternates: {
      canonical: "/topics",
    },
  };
}

export default async function TopicsPage() {
  const c = await getPageContent(TOPICS_INDEX_PAGE);
  const categoryDocuments = await getPublishedCategories();
  const categories = JSON.parse(
    JSON.stringify(categoryDocuments),
  ) as ICategory[];
  const totalSubtopics = categories.reduce(
    (total, category) => total + (category.subtopics?.length || 0),
    0,
  );
  const totalLinkedContent = new Set(
    categories.flatMap((category) => [
      ...(category.featuredPostSlugs || []).map((slug) => `post:${slug}`),
      ...(category.featuredUniversitySlugs || []).map(
        (slug) => `university:${slug}`,
      ),
      ...(category.subtopics || []).flatMap((subtopic) => [
        ...(subtopic.postSlugs || []).map((slug) => `post:${slug}`),
        ...(subtopic.universitySlugs || []).map(
          (slug) => `university:${slug}`,
        ),
      ]),
    ]),
  ).size;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: plain(c.schema.name),
        url: "https://www.lnatexamindia.com/topics",
        description: plain(c.schema.description),
      },
      createBreadcrumbSchema([
        { label: plain(c.hero.breadcrumbs.home), href: "/" },
        { label: plain(c.hero.breadcrumbs.current), href: "/topics" },
      ]),
      {
        "@type": "FAQPage",
        mainEntity: c.faq.items.map((faq) => ({
          "@type": "Question",
          name: plain(faq.question),
          acceptedAnswer: {
            "@type": "Answer",
            text: plain(faq.answer),
          },
        })),
      },
      {
        "@type": "ItemList",
        name: plain(c.schema.hubListName),
        itemListElement: categories.map((category, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: category.name,
          url: `https://www.lnatexamindia.com/topics/${category.slug}`,
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#fbfaf7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <TopicsArchiveHero
        content={c.hero}
        totalHubs={categories.length}
        totalSubtopics={totalSubtopics}
        totalLinkedContent={totalLinkedContent}
      />
      <TopicsKnowledgeMap content={c.knowledgeMap} />
      <TopicsArchiveSection content={c.archive} categories={categories} />
      <FAQSection
        faqItems={c.faq.items}
        eyebrow={c.faq.eyebrow}
        heading={c.faq.heading}
        highlightedHeading={c.faq.highlightedHeading}
      />
      <TopicsEnquiryCTA content={c.cta} />
    </main>
  );
}

import type { Metadata } from "next";
import FAQHero from "@/components/faq/FAQHero";
import FAQCategoryNav from "@/components/faq/FAQCategoryNav";
import FAQCategoryGrid from "@/components/faq/FAQAccordion";
import type { FAQItem } from "@/components/faq/FAQAccordion";
import FAQFinalCTA from "@/components/faq/FAQFinalCTA";
import { createBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { getPageContent } from "@/lib/pages/getPageContent";
import { plain } from "@/lib/pages/rich";
import { getPublishedFAQs } from "@/services/faqService";
import { FAQ_PAGE } from "./content";

/* Copy lives in ./content.ts and is editable through the CMS; the FAQ entries stored in the database stay dynamic. */

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent(FAQ_PAGE);
  return {
    title: plain(meta.title),
    description: plain(meta.description),
    alternates: {
      canonical: "/faq",
    },
  };
}

/** The built-in answers are plain text shown inside the HTML the FAQ cards render, so markup characters are shown as typed. */
const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function getFaqsFromDB(): Promise<FAQItem[]> {
  const faqDocuments = await getPublishedFAQs();

  return faqDocuments.map((faq) => ({
    _id: faq._id.toString(),
    category: faq.category,
    question: faq.question,
    answerHtml: faq.answer,
    sourceUrl: faq.sourceUrl,
    lastReviewedAt: faq.lastUpdated?.toISOString(),
  }));
}

export default async function FAQPage() {
  const c = await getPageContent(FAQ_PAGE);

  // The built-in list (content.ts `faqs`) is only the fallback: any published database FAQ replaces it whole.
  const allFaqs: FAQItem[] = c.faqs.map((faq, index) => ({
    _id: `content-pack-faq-${index + 1}`,
    category: faq.category,
    question: faq.question,
    answerHtml: `<p>${escapeHtml(faq.answer)}</p>`,
  }));

  const backendFaqs = await getFaqsFromDB();
  const visibleFaqs = backendFaqs.length ? backendFaqs : allFaqs;
  const categories = Array.from(new Set(visibleFaqs.map((f) => f.category)));

  const schemaFaqs = backendFaqs.length
    ? backendFaqs.map((faq) => ({
        question: faq.question,
        answer: faq.answerHtml.replace(/<[^>]*>?/gm, ""),
      }))
    : c.faqs.map((faq) => ({
        question: plain(faq.question),
        answer: plain(faq.answer),
      }));

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: schemaFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      createBreadcrumbSchema(
        c.hero.breadcrumbs.map((item) => ({ label: plain(item.label), href: item.href })),
      ),
    ],
  };

  return (
    <main className="bg-[#F7F3EC] min-h-screen">
      {/* Inject AEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* 1. Featured FAQs & Hero Hook */}
      <FAQHero content={c.hero} />

      {/* 2. Sticky Category Navigation */}
      {categories.length > 0 && (
        <FAQCategoryNav categories={categories} content={c.categoryNav} />
      )}

      {/* 3. Render an Accordion Group for each Category */}
      <div className="pb-24">
        {categories.map((category) => (
          <FAQCategoryGrid
            key={category}
            category={category}
            faqs={visibleFaqs.filter((f) => f.category === category)}
            content={c.faqList}
          />
        ))}
      </div>
      <FAQFinalCTA content={c.finalCta} />
    </main>
  );
}

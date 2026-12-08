import type { Metadata } from "next";

import ApplyHero from "@/components/how-to-apply/ApplyHero"; // Use your existing hero
import ApplyTimeline from "@/components/how-to-apply/ApplyTimeline";
import ApplyDeadlines from "@/components/how-to-apply/ApplyDeadlines";
import ApplyHowWeHelp from "@/components/how-to-apply/ApplyHowWeHelp";
import FAQSection from "@/components/universities/FAQSection";
import FAQFinalCTA from "@/components/faq/FAQFinalCTA"; // Reuse your high-converting CTA
import { createBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { getSiteUrl } from "@/lib/siteUrl";
import { getPageContent } from "@/lib/pages/getPageContent";
import { plain } from "@/lib/pages/rich";
import { HOW_TO_APPLY_PAGE } from "./content";

/* Copy lives in ./content.ts and is editable through the CMS. */

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPageContent(HOW_TO_APPLY_PAGE);
  return {
    title: plain(meta.title),
    description: plain(meta.description),
    alternates: {
      canonical: "/how-to-apply",
    },
  };
}

export default async function HowToApplyPage() {
  const c = await getPageContent(HOW_TO_APPLY_PAGE);
  const siteUrl = getSiteUrl();
  const faqItems = c.faq.items.map((faq) => ({
    question: plain(faq.question),
    answer: plain(faq.answer),
  }));
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: plain(c.schema.headline),
        name: plain(c.schema.headline),
        url: `${siteUrl}/how-to-apply`,
        description: plain(c.schema.description),
        author: {
          "@type": "Organization",
          name: "LNAT Exam India",
        },
        publisher: {
          "@type": "Organization",
          name: "LNAT Exam India",
        },
      },
      {
        "@type": "HowTo",
        name: plain(c.schema.howToName),
        description: plain(c.schema.howToDescription),
        step: c.schema.howToSteps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: `Step ${index + 1}`,
          text: plain(step),
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((faq) => ({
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
    <main className="min-h-screen bg-[#F7F3EC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ApplyHero content={c.hero} />
      <ApplyDeadlines content={c.deadlines} />
      <ApplyTimeline content={c.timeline} />
      <ApplyHowWeHelp content={c.howWeHelp} />
      <FAQSection
        faqItems={faqItems}
        eyebrow={c.faq.eyebrow}
        heading={c.faq.heading}
        highlightedHeading={c.faq.highlightedHeading}
      />
      <FAQFinalCTA content={c.finalCta} />
    </main>
  );
}

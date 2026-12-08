import type { Metadata } from "next";
import ResourcesHero from "@/components/free-resources/ResourcesHero";
import ResourcesOfficialPractice from "@/components/free-resources/ResourcesOfficialPractice";
import ResourcesClient from "@/components/free-resources/ResourcesClient";
import FAQSection from "@/components/universities/FAQSection";
import { getResources } from "@/services/resourceService";
import { IResource } from "@/types/backend.types";
import { createBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { getSiteUrl } from "@/lib/siteUrl";
import { getPageContent } from "@/lib/pages/getPageContent";
import { plain } from "@/lib/pages/rich";
import { FREE_RESOURCES_PAGE } from "./content";

/* Copy lives in ./content.ts and is editable through the CMS; the resources come from the database. */

export async function generateMetadata(): Promise<Metadata> {
  const c = await getPageContent(FREE_RESOURCES_PAGE);
  return {
    title: plain(c.meta.title),
    description: plain(c.meta.description),
    alternates: {
      canonical: "/free-resources",
    },
  };
}

export default async function FreeResourcesPage() {
  const c = await getPageContent(FREE_RESOURCES_PAGE);
  const siteUrl = getSiteUrl();
  const resourceDocuments = await getResources({ status: "published" });
  const resources = JSON.parse(JSON.stringify(resourceDocuments)) as IResource[];

  const clientResources = resources.map((resource) => ({
    id: resource._id || resource.slug,
    title: resource.title,
    slug: resource.slug,
    category: resource.category,
    shortDescription: resource.shortDescription,
    iconName: resource.iconName,
    fileUrl: resource.fileUrl,
    fileFormat: resource.fileFormat,
    fileBytes: resource.fileBytes,
    downloadLabel: resource.downloadLabel,
    status: resource.status,
  }));
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: plain(c.schema.pageName),
        url: `${siteUrl}/free-resources`,
        description: plain(c.schema.pageDescription),
      },
      {
        "@type": "ItemList",
        name: plain(c.schema.listName),
        itemListElement: resources.map((resource, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: resource.title,
          url: `${siteUrl}/free-resources#${resource.slug}`,
        })),
      },

      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((faq) => ({
          "@type": "Question",
          name: plain(faq.question),
          acceptedAnswer: {
            "@type": "Answer",
            text: plain(faq.answer),
          },
        })),
      },
      createBreadcrumbSchema([
        { label: plain(c.hero.breadcrumbHome), href: "/" },
        { label: plain(c.hero.breadcrumbCurrent), href: "/free-resources" },
      ]),
    ],
  };

  return (
    <main className="min-h-screen bg-[#fdfbf7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ResourcesHero content={c.hero} />
      <ResourcesOfficialPractice
        resources={clientResources}
        content={c.official}
        modalContent={c.leadModal}
      />
      <ResourcesClient
        resources={clientResources}
        content={c.library}
        modalContent={c.leadModal}
      />
      <FAQSection
        faqItems={c.faqs}
        eyebrow={c.faqSection.eyebrow}
        heading={c.faqSection.heading}
        highlightedHeading={c.faqSection.highlightedHeading}
      />
    </main>
  );
}

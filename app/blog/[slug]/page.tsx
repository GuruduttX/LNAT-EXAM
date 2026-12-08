import { notFound } from "next/navigation";

import BlogDetailsHero from "@/components/blog/BlogDetailsHero";
import BlogContentLayout from "@/components/blog/BlogContentLayout";
import { getBlogBySlug, getPublishedBlogSlugs } from "@/services/blogService";
import { IBlog } from "@/types/backend.types";
import { createBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { getSiteUrl } from "@/lib/siteUrl";
import { getPageContent } from "@/lib/pages/getPageContent";
import { plain } from "@/lib/pages/rich";
import { BLOG_POST_TEMPLATE_PAGE } from "./content";

/* The post is the CMS "blog" type; the copy every post page shares is ./content.ts (CMS "page" id "blog-post-template"). */

interface BlogDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function enrichContentWithHeadingIds(content: string) {
  const tocItems: TocItem[] = [];

  const enhancedContent = content.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (_match, rawLevel, attributes, innerHtml) => {
      const level = Number(rawLevel) as 2 | 3;
      const text = stripHtml(innerHtml);
      const id = slugifyHeading(text);
      tocItems.push({ id, text, level });

      if (/id\s*=/.test(attributes)) {
        return `<h${level}${attributes}>${innerHtml}</h${level}>`;
      }

      return `<h${level}${attributes} id="${id}">${innerHtml}</h${level}>`;
    },
  );

  return {
    enhancedContent,
    tocItems,
  };
}

function formatDate(dateValue?: string | Date) {
  if (!dateValue) return null;

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return String(dateValue);
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export async function generateStaticParams() {
  const slugs = await getPublishedBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogDetailsPageProps) {
  const { slug } = await params;
  const blogDocument = await getBlogBySlug(slug);
  const siteUrl = getSiteUrl();

  if (!blogDocument) {
    const c = await getPageContent(BLOG_POST_TEMPLATE_PAGE);
    return {
      title: plain(c.meta.notFoundTitle),
    };
  }

  const title =
    blogDocument.meta?.title ||
    blogDocument.structuredData?.title ||
    blogDocument.title;
  const description =
    blogDocument.meta?.description ||
    blogDocument.structuredData?.description ||
    blogDocument.excerpt;
  const image =
    blogDocument.heroImage?.url ||
    blogDocument.featuredImage ||
    blogDocument.image;
  const canonicalUrl = `${siteUrl}/blog/${blogDocument.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title,
      description,
      images: image ? [{ url: image, alt: blogDocument.alt || title }] : [],
      publishedTime: blogDocument.publishedAt || undefined,
      modifiedTime: blogDocument.updatedAt?.toISOString(),
      authors: [blogDocument.author.name],
      section: blogDocument.category,
      tags: blogDocument.tags || [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : [],
    },
  };
}

export default async function BlogDetailsPage({
  params,
}: BlogDetailsPageProps) {
  const { slug } = await params;
  const [blogDocument, c] = await Promise.all([
    getBlogBySlug(slug),
    getPageContent(BLOG_POST_TEMPLATE_PAGE),
  ]);

  if (!blogDocument) {
    notFound();
  }

  const blog = JSON.parse(JSON.stringify(blogDocument)) as IBlog;
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/blog/${blog.slug}`;
  const schemaTitle =
    blog.structuredData?.title || blog.meta?.title || blog.title;
  const schemaDescription =
    blog.structuredData?.description || blog.meta?.description || blog.excerpt;
  const heroImage = blog.heroImage?.url || blog.featuredImage || blog.image;
  const { enhancedContent, tocItems } = enrichContentWithHeadingIds(
    blog.content || "",
  );
  const displayUpdatedAt =
    formatDate(blog.updatedAt) || formatDate(blog.publishedAt);
  const displayPublishedAt = formatDate(blog.publishedAt);
  const breadcrumbItems = [
    {
      label: plain(c.breadcrumb.home),
      href: "/",
    },
    {
      label: plain(c.breadcrumb.blog),
      href: "/blog",
    },
    ...(blog.primaryCategorySlug
      ? [
          {
            label: blog.primaryCategorySlug
              .split("-")
              .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
              .join(" "),
            href: `/topics/${blog.primaryCategorySlug}`,
          },
        ]
      : []),
    {
      label: blog.title,
      href: `/blog/${blog.slug}`,
    },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Article", "BlogPosting"],
        "@id": `${pageUrl}#article`,
        headline: schemaTitle,
        name: schemaTitle,
        description: schemaDescription,
        image: heroImage ? [heroImage] : undefined,
        datePublished: blog.publishedAt || blog.createdAt,
        dateModified: blog.updatedAt || blog.publishedAt || blog.createdAt,
        author: {
          "@type": "Person",
          name: blog.author.name,
          jobTitle: blog.author.role || undefined,
        },
        publisher: {
          "@type": "Organization",
          name: "LNAT Exam India",
          url: siteUrl,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        articleSection: blog.category,
        keywords: blog.tags?.join(", ") || undefined,
        about: blog.primaryCategorySlug
          ? {
              "@type": "Thing",
              name: blog.primaryCategorySlug
                .split("-")
                .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
                .join(" "),
            }
          : undefined,
        wordCount: blog.wordCount,
        citation: blog.sources || [],
      },
      createBreadcrumbSchema(breadcrumbItems),
      ...(blog.faqs?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: blog.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: stripHtml(faq.answer),
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8F5EE]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <BlogDetailsHero
        blog={blog}
        breadcrumbItems={breadcrumbItems}
        displayPublishedAt={displayPublishedAt}
        displayUpdatedAt={displayUpdatedAt}
        content={c}
      />
      <BlogContentLayout
        blog={{ ...blog, content: enhancedContent }}
        tocItems={tocItems}
        displayUpdatedAt={displayUpdatedAt}
        content={c}
      />
    </main>
  );
}

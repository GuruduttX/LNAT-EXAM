import type { Metadata } from "next";
import { BookOpen, Compass, Sparkles, type LucideIcon } from "lucide-react";

import FinalCTA from "@/components/Home/FinalCTA";
import { getPublishedBlogs } from "@/services/blogService";
import { getPublishedCategories } from "@/services/categoryService";
import { IBlog, ICategory } from "@/types/backend.types";
import BlogArchiveHero from "@/components/BlogArchive/blogArchiveHero";
import BlogArchiveGrid from "@/components/BlogArchive/BlogArchiveGrid";
import TopicHubsArchive from "@/components/TopicHub/TopicHubArchive";
import LatestBlogsGrid from "@/components/BlogArchive/LatestBlogsGrid";
import { createBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { getPageContent } from "@/lib/pages/getPageContent";
import { plain } from "@/lib/pages/rich";
import { BLOG_INDEX_PAGE } from "./content";

/* The static copy lives in ./content.ts (CMS "page" id "blog"); posts and topic hubs come from the database. */

export async function generateMetadata(): Promise<Metadata> {
  const c = await getPageContent(BLOG_INDEX_PAGE);
  return {
    title: plain(c.meta.title),
    description: plain(c.meta.description),
    alternates: {
      canonical: "/blog",
    },
  };
}

/** Icons the "How to use this page" cards can name (content.ts `guide.items[].icon`); anything else shows a compass. */
const GUIDE_ICONS: Record<string, LucideIcon> = {
  compass: Compass,
  "book-open": BookOpen,
  sparkles: Sparkles,
};

// getPublishedBlogs sorts cornerstone posts first, which the featured pick and
// the hub cards rely on. The archive grid is a plain chronological list, so it
// gets its own newest-first ordering.
function getPublishedTime(blog: IBlog) {
  const stamp = blog.publishedAt || blog.createdAt;
  if (!stamp) return 0;

  const time = stamp instanceof Date ? stamp.getTime() : Date.parse(stamp);
  return Number.isNaN(time) ? 0 : time;
}

async function getBlogIndexData() {
  const [blogDocuments, categoryDocuments] = await Promise.all([
    getPublishedBlogs(30),
    getPublishedCategories(),
  ]);

  const blogs = JSON.parse(JSON.stringify(blogDocuments)) as IBlog[];
  const categories = JSON.parse(JSON.stringify(categoryDocuments)) as ICategory[];

  const archiveBlogs = [...blogs].sort(
    (first, second) => getPublishedTime(second) - getPublishedTime(first),
  );

  const cornerstoneBlogs = blogs.filter((blog) => blog.isCornerstone).slice(0, 3);
  const featuredBlogs =
    cornerstoneBlogs.length >= 3 ? cornerstoneBlogs : blogs.slice(0, 3);

  const latestBlogs = blogs
    .filter((blog) => !featuredBlogs.some((featured) => featured.slug === blog.slug))
    .slice(0, 9);

  const hubCards = categories
    .filter((category) => category.status === "published")
    .map((category) => {
      const relatedBlogs = blogs
        .filter((blog) => blog.primaryCategorySlug === category.slug)
        .slice(0, 3);

      return {
        category,
        relatedBlogs,
      };
    })
    .filter((item) => item.relatedBlogs.length > 0 || item.category.featuredPostSlugs?.length)
    .slice(0, 6);

  return {
    blogs,
    archiveBlogs,
    featuredBlogs,
    latestBlogs,
    hubCards,
  };
}

export default async function BlogIndexPage() {
  const [c, { archiveBlogs, latestBlogs, hubCards }] = await Promise.all([
    getPageContent(BLOG_INDEX_PAGE),
    getBlogIndexData(),
  ]);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://www.lnatexamindia.com/blog",
        name: plain(c.schema.name),
        description: plain(c.schema.description),
      },
      createBreadcrumbSchema([
        { label: plain(c.breadcrumb.home), href: "/" },
        { label: plain(c.breadcrumb.blog), href: "/blog" },
      ]),
      {
        "@type": "ItemList",
        name: plain(c.schema.listName),
        itemListElement: archiveBlogs.map((blog, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: blog.title,
          url: `https://www.lnatexamindia.com/blog/${blog.slug}`,
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8F5EE]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

     <BlogArchiveHero content={c.hero} breadcrumb={c.breadcrumb} />

      <BlogArchiveGrid blogs={archiveBlogs} content={c.archive} />

     <TopicHubsArchive hubCards={hubCards} content={c.topicHubs} />

      <LatestBlogsGrid latestBlogs={latestBlogs} content={c.latest} />

      <section className="px-4 pb-16 pt-4 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-[#E4DCCF] bg-white p-8 shadow-[0_16px_36px_rgba(20,31,45,0.05)] lg:p-10">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B08D4F]">
                {c.guide.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0E1B2A]">
                {c.guide.heading}
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                {c.guide.text}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-1">
              {c.guide.items.map((item, index) => {
                const Icon = GUIDE_ICONS[item.icon] ?? Compass;
                return (
                  <div
                    key={index}
                    className="rounded-[24px] border border-[#ECE3D5] bg-[#FCFBF8] p-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F7F3EC] text-[#9A7B4F]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-[#0E1B2A]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA content={c.finalCta} />
    </main>
  );
}

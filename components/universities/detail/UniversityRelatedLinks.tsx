"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, FileDown, GraduationCap, GitCompare } from "lucide-react";
import type { UniversityTemplateContent } from "@/app/universities/[slug]/content";

interface RelatedLink {
  label: string;
  href: string;
}

interface UniversityRelatedLinksProps {
  university: {
    relatedBlogs?: string[];
    relatedResources?: string[];
    relatedUniversities?: string[];
    comparisonLinks?: RelatedLink[];
  };
  /** Shared template copy (app/universities/[slug]/content.ts). */
  content: UniversityTemplateContent["relatedLinks"];
}

function formatSlug(slug: string) {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function LinkCard({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const isExternal = href.startsWith("http");
  const className =
    "group flex items-center justify-between gap-4 rounded-2xl border border-black/[0.05] bg-white px-4 py-3 text-[13px] font-bold text-[#0D1B3E] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A84C]/35 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]";

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        <span>{label}</span>
        <ArrowRight className="h-4 w-4 shrink-0 text-[#C9A84C] transition-transform group-hover:translate-x-1" />
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      <span>{label}</span>
      <ArrowRight className="h-4 w-4 shrink-0 text-[#C9A84C] transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export default function UniversityRelatedLinks({
  university,
  content,
}: UniversityRelatedLinksProps) {
  const groups = [
    {
      title: content.blogsTitle,
      icon: BookOpen,
      links: (university.relatedBlogs || []).map((slug) => ({
        label: formatSlug(slug),
        href: `/blog/${slug}`,
      })),
    },
    {
      title: content.resourcesTitle,
      icon: FileDown,
      links: (university.relatedResources || []).map((slug) => ({
        label: formatSlug(slug),
        href: content.resourcesHref,
      })),
    },
    {
      title: content.universitiesTitle,
      icon: GraduationCap,
      links: (university.relatedUniversities || []).map((slug) => ({
        label: formatSlug(slug),
        href: `/universities/${slug}`,
      })),
    },
    {
      title: content.comparisonsTitle,
      icon: GitCompare,
      links: university.comparisonLinks || [],
    },
  ].filter((group) => group.links.length);

  if (!groups.length) return null;

  return (
    <section className="border-t border-black/[0.07] bg-[#F7F3EC] px-4 py-8 sm:px-6 md:py-10 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 max-w-3xl text-center md:text-start">
          <div className="mb-3 flex items-center justify-center gap-2 md:justify-start">
            <div className="h-px w-6 bg-[#C9A84C]/40 md:hidden" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A84C]">
              {content.eyebrow}
            </span>
            <div className="h-px w-8 bg-[#C9A84C]/40" />
          </div>
          <h2 className="text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight text-[#0D1B3E]">
            {content.heading}
          </h2>
        </div>

        {/* Mobile: horizontal snap carousel | md+: equal-height grid */}
        <div className="-mx-4 flex snap-x snap-mandatory overflow-x-auto px-4 pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-4">
          {groups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                key={group.title}
                className="mr-4 flex h-90 w-[82vw] max-w-80 shrink-0 snap-center flex-col rounded-3xl border border-black/[0.07] bg-[#FDFBF7] p-5 shadow-[0_12px_30px_rgba(20,31,45,0.04)] md:mr-0 md:w-full md:max-w-none"
              >
                <div className="mb-4 flex shrink-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#0D1B3E] text-[#C9A84C]">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-[15px] font-extrabold text-[#0D1B3E]">
                    {group.title}
                  </h3>
                </div>
                {/* Vertically scrollable link list inside the fixed-height card */}
                <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1 scrollbar-thin [scrollbar-color:rgba(201,168,76,0.4)_transparent]">
                  {group.links.map((link) => (
                    <LinkCard
                      key={`${group.title}-${link.href}-${link.label}`}
                      href={link.href}
                      label={link.label}
                    />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

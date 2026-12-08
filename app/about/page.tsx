import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  Landmark,
  SearchCheck,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import AboutCTA from "@/components/about/AboutCTA";
import FAQSection from "@/components/universities/FAQSection";
import { createBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { getSiteUrl } from "@/lib/siteUrl";
import AboutHero from "@/components/about/AboutHero";
import MentorIntroduction from "@/components/about/Mentor";
import { getPageContent } from "@/lib/pages/getPageContent";
import { plain, rich } from "@/lib/pages/rich";
import { ABOUT_PAGE } from "./content";

/* Copy lives in ./content.ts and is editable through the CMS. */

export async function generateMetadata(): Promise<Metadata> {
  const c = await getPageContent(ABOUT_PAGE);
  return {
    title: plain(c.meta.title),
    description: plain(c.meta.description),
    alternates: {
      canonical: "/about",
    },
  };
}

/** Icons the purpose cards and editorial steps can name (content.ts `icon`); anything else shows book-open-check. */
const ICONS: Record<string, LucideIcon> = {
  "graduation-cap": GraduationCap,
  landmark: Landmark,
  "book-open-check": BookOpenCheck,
  "search-check": SearchCheck,
  "file-check": FileCheck2,
  "shield-check": ShieldCheck,
};

export default async function AboutPage() {
  const c = await getPageContent(ABOUT_PAGE);
  const siteUrl = getSiteUrl();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${siteUrl}/#organization`,
        name: plain(c.schema.organizationName),
        url: siteUrl,
        email: plain(c.schema.organizationEmail),
        description: plain(c.schema.organizationDescription),
      },
      {
        "@type": "AboutPage",
        "@id": `${siteUrl}/about#webpage`,
        url: `${siteUrl}/about`,
        name: plain(c.schema.pageName),
        description: plain(c.schema.pageDescription),
        about: {
          "@id": `${siteUrl}/#organization`,
        },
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
        { label: plain(c.schema.breadcrumbLabel), href: "/about" },
      ]),
    ],
  };

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <AboutHero content={c.hero} />

      <section className="relative px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <DotGrid />
        <div className="relative mx-auto max-w-[1280px]">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel text={c.purpose.eyebrow} centered />
            <h2 className="text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight text-[#0D1B3E]">
              {c.purpose.heading}
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-slate-500">
              {rich(c.purpose.text)}
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {c.purpose.items.map(({ icon, title, description }, i) => {
              const Icon = ICONS[icon] ?? BookOpenCheck;
              return (
                <article
                  key={i}
                  className="rounded-2xl border border-black/[0.07] bg-white p-6 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C9A84C]/10 text-[#C9A84C]">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-5 text-[18px] font-bold text-[#0D1B3E]">
                    {title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-slate-500">
                    {rich(description)}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <MentorIntroduction content={c.mentor} />
      <section className="border-y border-black/[0.07] bg-[#FDFBF7] px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
          <div>
            <SectionLabel text={c.approach.eyebrow} />
            <h2 className="text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight text-[#0D1B3E]">
              {c.approach.heading}
            </h2>
            <p className="mt-5 text-[14px] leading-[1.85] text-slate-600">
              {rich(c.approach.text)}
            </p>
            <Link
              href={c.approach.linkHref}
              className="group mt-7 inline-flex items-center gap-2 text-[13px] font-bold text-[#8B6914]"
            >
              {c.approach.linkLabel}
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="rounded-3xl border border-[#C9A84C]/15 bg-[#0D1B3E] p-6 shadow-[0_16px_40px_rgba(13,27,62,0.18)] md:p-8">
            <div className="flex items-center gap-3 border-b border-white/10 pb-5">
              <HeartHandshake size={20} className="text-[#C9A84C]" />
              <h3 className="text-[18px] font-bold text-white">
                {c.approach.promiseTitle}
              </h3>
            </div>
            <div className="mt-6 space-y-5">
              {c.approach.promises.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <ShieldCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-[#C9A84C]"
                  />
                  <p className="text-[13px] leading-relaxed text-white/70">
                    {rich(item)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <DotGrid />
        <div className="relative mx-auto max-w-[1280px]">
          <div className="max-w-3xl">
            <SectionLabel text={c.editorial.eyebrow} />
            <h2 className="text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight text-[#0D1B3E]">
              {c.editorial.heading}
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-slate-500">
              {rich(c.editorial.text)}
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {c.editorial.steps.map(({ icon, title, description }, index) => {
              const Icon = ICONS[icon] ?? BookOpenCheck;
              return (
                <article
                  key={index}
                  className="rounded-2xl border border-black/[0.07] bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D1B3E]/5 text-[#0D1B3E]">
                      <Icon size={18} />
                    </div>
                    <span className="text-[11px] font-bold text-[#C9A84C]">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[16px] font-bold text-[#0D1B3E]">
                    {title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-slate-500">
                    {rich(description)}
                  </p>
                </article>
              );
            })}
          </div>

          <a
            href={c.editorial.linkHref}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-[13px] font-bold text-[#8B6914]"
          >
            {c.editorial.linkLabel}
            <ExternalLink size={14} />
          </a>
        </div>
      </section>

      <section className="border-t border-black/[0.07] bg-[#FDFBF7] px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <SectionLabel text={c.proof.eyebrow} />
            <h2 className="text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight text-[#0D1B3E]">
              {c.proof.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-[14px] leading-[1.85] text-slate-600">
              {rich(c.proof.text)}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C9A84C]/20 bg-[#C9A84C]/[0.06] p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8B6914]">
              {c.proof.standardLabel}
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#0D1B3E]">
              {rich(c.proof.standardText)}
            </p>
          </div>
        </div>
      </section>

      <FAQSection
        faqItems={c.faqs}
        eyebrow={c.faqSection.eyebrow}
        heading={c.faqSection.heading}
        highlightedHeading={c.faqSection.highlightedHeading}
      />

      <AboutCTA content={c.cta} />
    </main>
  );
}

function SectionLabel({
  text,
  centered = false,
}: {
  text: string;
  centered?: boolean;
}) {
  return (
    <div
      className={`mb-4 flex items-center gap-3 ${centered ? "justify-center" : ""}`}
    >
      <div className="h-px w-8 bg-[#C9A84C]/40" />
      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A84C]">
        {text}
      </span>
      <div className="h-px w-8 bg-[#C9A84C]/40" />
    </div>
  );
}

function DotGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle,rgba(13,27,62,0.04)_1px,transparent_1px)] [background-size:26px_26px]" />
  );
}

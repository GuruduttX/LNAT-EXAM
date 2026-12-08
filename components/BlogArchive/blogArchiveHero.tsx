"use client";

import { motion } from "framer-motion";
import { BookOpen, Award, Library, type LucideIcon } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { rich } from "@/lib/pages/rich";
import type { BlogIndexContent } from "@/app/blog/content";

/** Icons the number cards can name (content.ts `hero.stats[].icon`); anything else shows a book. */
const ICONS: Record<string, LucideIcon> = {
  "book-open": BookOpen,
  award: Award,
  library: Library,
};

interface BlogArchiveHeroProps {
  content: BlogIndexContent["hero"];
  breadcrumb: BlogIndexContent["breadcrumb"];
}

export default function BlogArchiveHero({
  content,
  breadcrumb,
}: BlogArchiveHeroProps) {
  return (
    <section className="relative w-full border-b border-black/[0.07] bg-[#F7F3EC] pt-10 pb-12  md:pb-16 ">
      {/* Dense, subtle architectural background pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60
        [background-image:radial-gradient(circle,rgba(13,27,62,0.04)_1px,transparent_1px)]
        [background-size:20px_20px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: breadcrumb.home, href: "/" },
            { label: breadcrumb.blog, href: "/blog" },
          ]}
          className="mb-7"
        />

        {/* Header Area - Compact and highly readable */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 md:mb-12"
        >
          <div className="mb-4 flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9A84C]">
              {content.eyebrow}
            </span>
          </div>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="max-w-3xl text-[clamp(1.8rem,4vw,3.2rem)] font-extrabold leading-[1.1] tracking-tight text-[#0D1B3E]">
              {rich(content.heading, {
                hl: "bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] bg-clip-text text-transparent",
              })}
            </h1>
            <p className="max-w-md text-[14px] leading-relaxed text-slate-500 lg:text-right">
              {content.lead}
            </p>
          </div>
        </motion.div>

        {/* Dense Information Grid */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-4 sm:grid-cols-2 md:grid-cols-3"
        >
          {content.stats.map((stat, index) => {
            const Icon = ICONS[stat.icon] ?? BookOpen;
            // An odd last card fills the row on the two-column (sm) layout.
            const wide =
              index === content.stats.length - 1 && content.stats.length % 2 === 1;
            return (
              <div
                key={index}
                className={`group flex flex-col rounded-2xl border border-black/[0.06] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A84C]/30 hover:shadow-[0_12px_30px_rgba(13,27,62,0.06)] md:p-6${wide ? " sm:col-span-2 md:col-span-1" : ""}`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    {stat.label}
                  </p>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F7F3EC] text-[#0D1B3E] transition-colors group-hover:bg-[#C9A84C]/10 group-hover:text-[#C9A84C]">
                    <Icon size={16} strokeWidth={2} />
                  </div>
                </div>
                <p className="mb-2 text-[32px] font-extrabold leading-none text-[#0D1B3E]">
                  {stat.value}
                </p>
                <p className="mt-auto text-[13px] leading-relaxed text-slate-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

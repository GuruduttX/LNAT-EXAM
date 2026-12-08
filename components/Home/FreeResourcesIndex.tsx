"use client";

import { useRef } from "react";
import { m, useInView, Variants } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { rich } from "@/lib/pages/rich";
import type { HomeTopContent } from "@/app/home-content/top";

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

// Copy lives in app/home-content/top.ts (`freeResources`), editable through the CMS.
type FreeResourcesContent = HomeTopContent["freeResources"];

export default function FreeResourcesIndex({
  content,
}: {
  content: FreeResourcesContent;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <section className="py-10 lg:py-10 bg-[#FCFBFA]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column: Narrative Content */}
          <m.div
            className="lg:col-span-5 flex flex-col justify-center"
            variants={stagger}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <m.div variants={fadeUp} className="mb-6 text-center md:text-start">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/20 mb-6">
                <BookOpen size={12} className="text-[#C9A84C]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#C9A84C]">
                  {content.eyebrow}
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#0D1B3E] leading-[1.15] mb-6 tracking-tight">
                {content.titleLead} <br />
                <span className="text-[#C9A84C] italic">
                  {content.titleHighlight}
                </span>
              </h2>

              <p className="text-base text-slate-600 leading-relaxed font-light">
                {rich(content.text)}
              </p>
            </m.div>
          </m.div>

          {/* Right Column: Editorial Link Index */}
          <m.div
            className="lg:col-span-7"
            variants={stagger}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <m.div variants={fadeUp} className="mb-4 hidden lg:block">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                {content.listLabel}
              </span>
            </m.div>

            <div className="border-t border-[#0D1B3E]/10">
              {content.links.map((link, index) => (
                <m.div key={`${link.number}-${index}`} variants={fadeUp}>
                  <Link
                    href={link.href}
                    className="group flex flex-col sm:flex-row sm:items-center justify-between py-5 border-b border-[#0D1B3E]/10 transition-colors duration-300 hover:bg-[#0D1B3E]/[0.02] px-2 -mx-2 rounded-sm"
                  >
                    <div className="flex items-start sm:items-center gap-4 md:gap-6 mb-2 sm:mb-0">
                      <span className="text-xs font-serif text-slate-400 mt-1 sm:mt-0 transition-colors group-hover:text-[#C9A84C]">
                        {link.number}
                      </span>
                      <div>
                        <h3 className="text-lg md:text-xl font-serif text-[#0D1B3E] transition-colors duration-300 group-hover:text-[#C9A84C]">
                          {link.title}
                        </h3>
                        <p className="text-sm text-slate-500 font-light mt-1">
                          — {link.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex-shrink-0 self-end sm:self-center ml-10 sm:ml-4 text-slate-300 transition-all duration-300 group-hover:text-[#C9A84C] group-hover:-translate-y-1 group-hover:translate-x-1">
                      <ArrowUpRight size={20} strokeWidth={1.5} />
                    </div>
                  </Link>
                </m.div>
              ))}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

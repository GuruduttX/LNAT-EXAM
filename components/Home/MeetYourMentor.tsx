"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useInView, Variants } from "framer-motion";
import {
  Award,
  Globe,
  BookOpen,
  ChevronRight,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import { rich } from "@/lib/pages/rich";
import type { HomeTopContent } from "@/app/home-content/top";

// Copy lives in app/home-content/top.ts (`mentor`), editable through the CMS.
type MentorContent = HomeTopContent["mentor"];

/** Icons the credentials can name (top.ts `credentials[].icon`); anything else shows an award. */
const ICONS: Record<string, LucideIcon> = {
  award: Award,
  globe: Globe,
  "book-open": BookOpen,
};

function CredentialIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = ICONS[name] ?? Award;
  return <Icon {...props} />;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function MeetYourMentor({
  content,
}: {
  content: MentorContent;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <section className="py-10 lg:py-10 bg-white overflow-hidden" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#0D1B3E] font-bold leading-[1.15] mb-6 tracking-tight text-center ">
          {rich(content.title, { hl: "text-[#C9A84C] italic" })}
        </h2>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left: Image with Premium Offset Frame */}
          <m.div
            className="lg:col-span-5 relative max-w-md mx-auto lg:mx-0 w-full"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Accent background box */}
            <div className="absolute top-6 -left-6 w-full h-full border border-[#C9A84C]/30 bg-[#FCFBFA] rounded-sm hidden sm:block" />

            {/* Image Container */}
            <div className="relative z-10 aspect-[4/5] w-full overflow-hidden shadow-[0_20px_40px_rgba(13,27,62,0.1)] rounded-sm bg-[#0D1B3E]">
              <Image
                src={content.image}
                alt={content.imageAlt}
                fill
                sizes="(min-width: 480px) 448px, 100vw"
                className="object-cover object-center  hover:mix-blend-normal hover:opacity-100 transition-all duration-700"
              />

              {/* Subtle gradient overlay at bottom for depth */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0D1B3E]/80 to-transparent" />
            </div>

            {/* Small Floating Badge */}
            <div className="absolute -bottom-5 -right-5 sm:bottom-8 sm:-right-8 z-20 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-slate-100 rounded-sm">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#C9A84C] mb-1">
                {content.badgeLabel}
              </p>
              <p className="text-sm font-serif font-semibold text-[#0D1B3E]">
                {content.badgeText}
              </p>
            </div>
          </m.div>

          {/* Right: Editorial Content */}
          <m.div
            className="lg:col-span-7 flex flex-col justify-center"
            variants={stagger}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <m.div variants={fadeUp} className="mb-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#C9A84C] block mb-3">
                {content.eyebrow}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#0D1B3E] leading-tight mb-4">
                {content.name}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl font-light">
                {rich(content.bio)}
              </p>
            </m.div>

            <m.div
              variants={fadeUp}
              className="w-12 h-px bg-[#C9A84C]/30 my-8"
            />

            {/* Credentials List */}
            <div className="space-y-6 mb-10">
              {content.credentials.map((item, index) => (
                <m.div
                  key={index}
                  variants={fadeUp}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0D1B3E]/5 flex items-center justify-center text-[#C9A84C] mt-1">
                    <CredentialIcon name={item.icon} size={20} />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-bold text-[#0D1B3E] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </m.div>
              ))}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

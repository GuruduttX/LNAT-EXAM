"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import {
  Award,
  GraduationCap,
  Building2,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import type { Variants } from "framer-motion";
import type { AboutContent } from "@/app/about/content";
import { plain, rich } from "@/lib/pages/rich";

type MentorContent = AboutContent["mentor"];

/** Icons the experience cards can name (content.ts `mentor.experience[].icon`); anything else shows award. */
const EXPERIENCE_ICONS: Record<string, LucideIcon> = {
  award: Award,
  "graduation-cap": GraduationCap,
  building: Building2,
};

// --- Design System Animation Variants ---
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function MentorImageCollage({
  content,
  inView,
  className = "",
}: {
  content: MentorContent;
  inView: boolean;
  className?: string;
}) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={`relative mx-auto w-full max-w-sm pb-10 lg:mx-0 lg:max-w-none lg:pb-0 ${className}`}
    >
      <div className="absolute left-8 top-8 h-3/4 w-3/4 rounded-full bg-[#C9A84C]/10 blur-3xl" />

      <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] sm:max-w-[390px] lg:mx-0 lg:max-w-none">
        <motion.div
          variants={scaleIn}
          className="absolute right-0 top-0 h-[84%] w-[84%] overflow-hidden rounded-3xl border border-black/[0.05] shadow-[0_16px_40px_rgba(13,27,62,0.12)]"
        >
          <Image
            src={content.mainImage}
            alt={plain(content.mainImageAlt)}
            fill
            sizes="(max-width: 1024px) 82vw, 40vw"
            className="object-cover object-center"
          />
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={0.3}
          className="absolute bottom-0 left-0 h-[43%] w-[64%] overflow-hidden rounded-2xl border-4 border-white shadow-[0_24px_48px_rgba(13,27,62,0.18)] lg:-bottom-16"
        >
          <Image
            src={content.secondImage}
            alt={plain(content.secondImageAlt)}
            fill
            sizes="(max-width: 1024px) 58vw, 30vw"
            className="object-cover object-center"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function MentorIntroduction({ content }: { content: MentorContent }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <section
      id="mentor"
      ref={ref}
      className="bg-white px-4 py-10 sm:px-6 md:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <MentorImageCollage content={content} inView={inView} className="hidden lg:block" />

          {/* RIGHT COLUMN: Content & Experience Breakdown */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col text-center lg:text-left"
          >
            <motion.div
              variants={fadeUp}
              className="mb-4 flex items-center justify-center gap-3 lg:justify-start"
            >
              <div className="h-px w-8 bg-[#C9A84C]/40" />
              <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#C9A84C]">
                {content.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold leading-tight tracking-tight text-[#0D1B3E]"
            >
              {rich(content.heading, {
                hl: "bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] bg-clip-text text-transparent",
              })}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-5 max-w-2xl text-[14px] leading-relaxed text-slate-600 md:text-[15px] lg:mx-0"
            >
              {rich(content.text)}
            </motion.p>

            <MentorImageCollage content={content} inView={inView} className="mt-8 lg:hidden" />

            {/* Experience List */}
            <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-4">
              {content.experience.map((item, i) => {
                const Icon = EXPERIENCE_ICONS[item.icon] ?? Award;
                return (
                  <div
                    key={i}
                    className={`group flex flex-col items-center gap-4 rounded-2xl border border-black/[0.07] ${item.featured ? "bg-[#FDFBF7]" : "bg-white"} p-5 text-center transition-all duration-300 sm:flex-row sm:items-start sm:text-left`}
                    style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.boxShadow = "0 16px 40px rgba(0,0,0,0.08)";
                      el.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.boxShadow = "0 2px 10px rgba(0,0,0,0.04)";
                      el.style.transform = "translateY(0)";
                    }}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.featured ? "bg-[#0D1B3E]" : "bg-[#C9A84C]/10"} text-[#C9A84C]`}
                    >
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#0D1B3E]">
                        {item.title}
                      </h3>
                      {item.organisation ? (
                        <p className="text-[12px] font-semibold text-[#C9A84C]">
                          {item.organisation}
                        </p>
                      ) : null}
                      <ul className="mt-2 flex flex-col gap-1.5">
                        {item.points.map((point, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 text-[13px] text-slate-500"
                          >
                            <CheckCircle2
                              size={14}
                              className="mt-[2px] shrink-0 text-[#C9A84C]"
                            />
                            {rich(point)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

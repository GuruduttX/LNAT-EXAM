"use client";

import React, { useMemo, useRef, useState } from "react";
import { m, useInView, type Variants } from "framer-motion";
import {
  CalendarClock,
  ChevronDown,
  Clock3,
  FileText,
  GraduationCap,
  ShieldAlert,
  AlertCircle,
  type LucideIcon,
} from "lucide-react";
import { rich } from "@/lib/pages/rich";
import type { HomeBottomContent } from "@/app/home-content/bottom";

// --- Animation Variants ---
const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

// Copy lives in app/home-content/bottom.ts (`timeline`), editable through the CMS.
type TimelineContent = HomeBottomContent["timeline"];

/** Icons a milestone can name (`milestones[].icon`); anything else shows the calendar. */
const ICONS: Record<string, LucideIcon> = {
  "graduation-cap": GraduationCap,
  "file-text": FileText,
  clock: Clock3,
  "calendar-clock": CalendarClock,
  "shield-alert": ShieldAlert,
};

export default function LNATTimeline({ content }: { content: TimelineContent }) {
  const c = content;
  const containerRef = useRef<HTMLElement>(null);
  const timelineCardRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const isInView = useInView(containerRef, { once: true, margin: "-10% 0px" });

  // Milestones carry their position as id; null filter = "ALL".
  const timelineData = useMemo(
    () => c.milestones.map((item, id) => ({ ...item, id })),
    [c.milestones],
  );
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredTimeline = useMemo(() => {
    if (activeFilter === null) return timelineData;
    return timelineData.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter, timelineData]);

  const openTimelineItem = (id: number, shouldScroll = false) => {
    const selectedItem = timelineData.find((item) => item.id === id);
    const isVisibleInCurrentFilter =
      activeFilter === null || selectedItem?.categories.includes(activeFilter);

    if (!isVisibleInCurrentFilter) {
      setActiveFilter(null);
    }

    setExpandedId(id);

    if (!shouldScroll) return;

    window.setTimeout(() => {
      timelineCardRefs.current[id]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "center",
      });
    }, 80);
  };

  return (
    <section
      ref={containerRef}
      id="exam-timeline"
      className="relative w-full border-y border-black/[0.07] bg-[#F7F3EC] py-14 md:py-20 overflow-hidden"
    >
      {/* Design System Texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50
        [background-image:radial-gradient(circle,rgba(13,27,62,0.04)_1px,transparent_1px)]
        [background-size:26px_26px]"
      />

      <m.div
        variants={sectionVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10 mx-auto max-w-[1280px]"
      >
        {/* 1. Header Section (Inlined SectionHeading) */}
        <m.div
          variants={fadeUp}
          className="mb-10 flex flex-col items-center text-center px-4 md:mb-16"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-6 bg-[#C9A84C]/40" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A84C]">
              {c.eyebrow}
            </span>
            <div className="h-px w-6 bg-[#C9A84C]/40" />
          </div>
          <h2 className="mb-4 text-[clamp(1.5rem,4vw,2.5rem)] font-extrabold leading-tight tracking-tight text-[#0D1B3E] max-w-2xl">
            {rich(c.heading, {
              hl: "bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] bg-clip-text text-transparent",
            })}
          </h2>
          <p className="max-w-2xl text-[13px] md:text-[14px] leading-relaxed text-slate-500">
            {rich(c.intro)}
          </p>
        </m.div>

        {/* 2. Interactive Timeline Experience */}
        <m.div variants={fadeUp} className="mb-16 md:mb-24">
          <div className="mx-auto max-w-5xl">
            {/* Top Overview Rail (Mobile Horizontal Scroll) */}
            <div className="-mx-4 mb-8 flex snap-x snap-mandatory overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:mb-10 md:px-0">
              <div className="flex items-center gap-3 md:gap-4">
                {timelineData.map((item, index) => {
                  const isCritical = item.urgency === "critical";
                  const isActive = expandedId === item.id;
                  return (
                    <React.Fragment key={`rail-${item.id}`}>
                      <button
                        onClick={() => openTimelineItem(item.id, true)}
                        className={`group relative shrink-0 snap-center rounded-2xl border px-5 py-3 text-left transition-all duration-300 md:py-4 ${
                          isActive
                            ? "border-[#C9A84C]/40 bg-white shadow-[0_12px_30px_rgba(13,27,62,0.08)]"
                            : "border-black/[0.05] bg-white/60 hover:border-[#C9A84C]/30 hover:bg-white"
                        }`}
                      >
                        <div className="mb-2 flex items-center gap-2 md:mb-3">
                          <div
                            className={`h-1.5 w-1.5 rounded-full ${
                              isCritical ? "bg-[#8B1E1E]" : "bg-[#C9A84C]"
                            }`}
                          />
                          <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                            {item.month}
                          </span>
                        </div>
                        <p
                          className={`text-[12px] md:text-[14px] font-bold leading-snug transition-colors ${
                            isActive
                              ? "text-[#0D1B3E]"
                              : "text-slate-600 group-hover:text-[#0D1B3E]"
                          }`}
                        >
                          {item.title}
                        </p>
                      </button>
                      {index !== timelineData.length - 1 && (
                        <div className="hidden h-px w-8 bg-gradient-to-r from-[#C9A84C]/40 to-transparent md:block" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Category Filters */}
            <div className="mb-8 flex flex-wrap items-center justify-center gap-2 px-4 md:mb-12 md:justify-start md:px-0">
              {[null, ...c.filters].map((filter, i) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={i}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
                      active
                        ? "border-[#0D1B3E] bg-[#0D1B3E] text-[#C9A84C] shadow-md"
                        : "border-black/[0.06] bg-white text-slate-500 hover:border-[#C9A84C]/40 hover:text-[#0D1B3E]"
                    }`}
                  >
                    {filter ?? c.allFilterLabel}
                  </button>
                );
              })}
            </div>

            {/* Main Vertical/Horizontal Timeline */}
            <div className="relative">
              {/* Desktop Vertical Connecting Line */}
              <div className="absolute bottom-0 left-[18px] top-0 hidden w-px bg-gradient-to-b from-[#C9A84C]/10 via-[#C9A84C]/40 to-transparent md:block" />

              {/* Responsive Container: Horizontal Scroll on Mobile, Vertical Stack on Desktop */}
              <div className="-mx-4 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-4 pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:flex-col md:gap-6 md:overflow-visible md:px-0 md:pb-0">
                {filteredTimeline.map((item) => {
                  const expanded = expandedId === item.id;
                  const Icon = ICONS[item.icon] ?? CalendarClock;

                  return (
                    <m.div
                      key={`main-${item.id}`}
                      ref={(node) => {
                        timelineCardRefs.current[item.id] = node;
                      }}
                      layout
                      className="relative w-[85vw] max-w-[340px] shrink-0 snap-center md:w-full md:max-w-none md:shrink"
                    >
                      <div className="flex items-start gap-5">
                        {/* Timeline Node (Desktop Only) */}
                        <div className="relative z-10 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A84C]/30 bg-[#FDFBF7] shadow-sm md:flex">
                          <Icon size={16} className="text-[#0D1B3E]" />
                        </div>

                        {/* Expandable Card */}
                        <div
                          className={`w-full overflow-hidden rounded-2xl border transition-all duration-300 ${
                            expanded
                              ? "border-[#C9A84C]/40 bg-white shadow-[0_16px_40px_rgba(13,27,62,0.08)]"
                              : "border-black/[0.06] bg-[#FDFBF7] hover:border-[#C9A84C]/30 hover:bg-white"
                          }`}
                        >
                          <button
                            onClick={() =>
                              setExpandedId(expanded ? null : item.id)
                            }
                            className="w-full p-5 text-left md:p-6"
                          >
                            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
                              <div className="max-w-2xl">
                                <div className="mb-3 flex flex-wrap items-center gap-2">
                                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                                    {item.month}
                                  </span>
                                  {item.categories.map((tag, i) => (
                                    <span
                                      key={i}
                                      className="rounded-full bg-[#C9A84C]/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#C9A84C]"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                                <h3 className="mb-2 text-[16px] font-bold leading-snug text-[#0D1B3E] md:text-[20px]">
                                  {item.title}
                                </h3>
                                <p className="text-[13px] leading-relaxed text-slate-500 md:text-[14px]">
                                  {rich(item.summary)}
                                </p>
                              </div>

                              <div className="flex items-center justify-between lg:justify-end gap-4">
                                <div
                                  className={`rounded-full border px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] ${
                                    item.urgency === "critical"
                                      ? "border-[#8B1E1E]/20 bg-[#8B1E1E]/10 text-[#8B1E1E]"
                                      : item.urgency === "important"
                                      ? "border-[#C9A84C]/30 bg-[#C9A84C]/10 text-[#C9A84C]"
                                      : "border-black/[0.05] bg-black/[0.03] text-slate-500"
                                  }`}
                                >
                                  {item.urgency}
                                </div>
                                <m.div
                                  animate={{ rotate: expanded ? 180 : 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="rounded-full bg-slate-100 p-1.5 text-slate-500"
                                >
                                  <ChevronDown size={14} />
                                </m.div>
                              </div>
                            </div>
                          </button>

                          {/* Expanded Content (In DOM for AEO) */}
                          <m.div
                            initial={false}
                            animate={{
                              height: expanded ? "auto" : 0,
                              opacity: expanded ? 1 : 0,
                            }}
                            transition={{
                              duration: 0.4,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            <div className="border-t border-black/[0.05] p-5 md:p-6">
                              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                                <div className="lg:col-span-7">
                                  <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A84C]">
                                    <GraduationCap size={14} />{" "}
                                    {c.actionPlanLabel}
                                  </p>
                                  <div className="space-y-3">
                                    {item.details.map((detail, idx) => (
                                      <div
                                        key={idx}
                                        className="flex items-start gap-3"
                                      >
                                        <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D1B3E]/20" />
                                        <p className="text-[13px] leading-relaxed text-slate-600 md:text-[14px]">
                                          {rich(detail)}
                                        </p>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="lg:col-span-5">
                                  <div className="h-full rounded-xl border border-[#C9A84C]/20 bg-[#C9A84C]/[0.04] p-5">
                                    <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A84C]">
                                      <AlertCircle size={14} /> {c.noteLabel}
                                    </p>
                                    <p className="text-[13px] leading-relaxed text-slate-600 md:text-[14px]">
                                      {rich(item.note)}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </m.div>
                        </div>
                      </div>
                    </m.div>
                  );
                })}
              </div>
            </div>
          </div>
        </m.div>

        {/* 3. Updates & Advisory Notes Area */}
        <m.div variants={fadeUp} className="px-4 md:px-0">
          <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Updates Card (Inlined Premium Dark Card) */}
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#C9A84C]/15 bg-[#0D1B3E] p-6 shadow-[0_16px_48px_rgba(13,27,62,0.2)] lg:col-span-5 md:p-8">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9A84C]/10 text-[#C9A84C]">
                  <CalendarClock size={20} />
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#C9A84C]/70">
                    {c.updates.eyebrow}
                  </p>
                  <h3 className="mt-0.5 text-[16px] font-bold text-white md:text-[18px]">
                    {c.updates.title}
                  </h3>
                </div>
              </div>
              <p className="mb-6 text-[13px] leading-relaxed text-white/60">
                {rich(c.updates.intro)}
              </p>
              <div className="flex flex-col gap-3">
                {c.updates.items.map((update, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                  >
                    <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A84C]" />
                    <p className="text-[12px] leading-relaxed text-white/80 md:text-[13px]">
                      {rich(update)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strategic Notes Panel */}
            <div className="rounded-3xl border border-black/[0.05] bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.04)] lg:col-span-7 md:p-8">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0D1B3E]/[0.06] text-[#0D1B3E]">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    {c.notes.eyebrow}
                  </p>
                  <h3 className="text-[16px] font-bold text-[#0D1B3E] md:text-[20px]">
                    {c.notes.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-4 md:space-y-5">
                <div className="rounded-xl border border-black/[0.04] bg-[#FDFBF7] p-4 md:p-5">
                  <p className="text-[13px] leading-relaxed text-slate-600 md:text-[14px]">
                    {rich(c.notes.intro)}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
                  {c.notes.purposes.map((purpose, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-black/[0.04] p-4 md:p-5"
                    >
                      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                        {purpose.title}
                      </p>
                      <ul className="space-y-2 text-[13px] text-slate-600 md:text-[14px]">
                        {purpose.points.map((point, j) => (
                          <li key={j} className="flex gap-2">
                            <span className="text-[#C9A84C]">•</span>{" "}
                            {rich(point)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[#8B1E1E]/20 bg-[#8B1E1E]/[0.04] p-4 md:p-5">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8B1E1E]">
                    {c.notes.clarificationTitle}
                  </p>
                  <p className="text-[13px] leading-relaxed text-[#8B1E1E]/80 md:text-[14px]">
                    {rich(c.notes.clarification)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </m.div>
      </m.div>
    </section>
  );
}

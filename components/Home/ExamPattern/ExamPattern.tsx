"use client";

import React, { useState, useRef } from "react";
import { m, AnimatePresence, useInView, Variants } from "framer-motion";
import {
  BookOpen,
  Pen,
  Clock,
  Target,
  AlertCircle,
  CheckCircle,
  ChevronRight,
  Monitor,
  Brain,
  Lightbulb,
  FileText,
  TrendingUp,
  Shield,
  Info,
  ArrowRight,
  Zap,
  BarChart3,
  Users,
  MapPin,
  CreditCard,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import { plain, rich } from "@/lib/pages/rich";
import type { HomeBottomContent } from "@/app/home-content/bottom";

// Copy lives in app/home-content/bottom.ts (`examPattern`), editable through the CMS.
type ExamPatternContent = HomeBottomContent["examPattern"];

/** Icons the fact chips can name (`icon` in content); anything else shows the info icon. */
const ICONS: Record<string, LucideIcon> = {
  monitor: Monitor,
  clock: Clock,
  "file-text": FileText,
  target: Target,
  "book-open": BookOpen,
  pen: Pen,
  users: Users,
  shield: Shield,
  "bar-chart": BarChart3,
  "alert-circle": AlertCircle,
  "map-pin": MapPin,
  "credit-card": CreditCard,
  "rotate-ccw": RotateCcw,
};

function iconFor(key: string, size: number) {
  const Icon = ICONS[key] ?? Info;
  return <Icon size={size} />;
}

// ─────────────────────────────────────────────────────────────
// MOTION VARIANTS
// ─────────────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: d, ease: [0.22, 1, 0.36, 1] },
  }),
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

// ─────────────────────────────────────────────────────────────
// TABS
// ─────────────────────────────────────────────────────────────
// Tab order and icons stay in code; each tab's label is its panel's `tabLabel`.
const TABS = [
  { id: "overview", icon: <BarChart3 size={15} /> },
  { id: "sectionA", icon: <BookOpen size={15} /> },
  { id: "sectionB", icon: <Pen size={15} /> },
  { id: "scoring", icon: <TrendingUp size={15} /> },
  { id: "logistics", icon: <MapPin size={15} /> },
  { id: "strategy", icon: <Brain size={15} /> },
] as const;

type TabId = (typeof TABS)[number]["id"];

// ─────────────────────────────────────────────────────────────
// SHARED PRIMITIVES
// ─────────────────────────────────────────────────────────────

function Label({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <div className="h-px w-7 bg-[#C9A84C]/50" />
      <span className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#C9A84C]">
        {text}
      </span>
    </div>
  );
}

function InfoChip({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-black/[0.07] shadow-sm">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: `${accent}18`, color: accent }}
      >
        {icon}
      </div>
      <div>
        <div className="text-[10px] text-slate-400 font-medium mb-0.5">
          {label}
        </div>
        <div className="text-[13px] text-[#0D1B3E] font-bold">{value}</div>
      </div>
    </div>
  );
}

function DarkChip({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="p-4 rounded-2xl bg-[#0D1B3E] border border-[#C9A84C]/15">
      <div className="text-[#C9A84C] mb-2">{icon}</div>
      <div className="text-[10px] text-white/40 font-medium mb-1">{label}</div>
      <div className="text-sm text-white font-bold">{value}</div>
    </div>
  );
}

function BulletItem({
  text,
  danger,
  sub,
}: {
  text: string;
  danger?: boolean;
  sub?: string;
}) {
  return (
    <div className="flex gap-2.5 mb-2.5 items-start">
      <div
        className={`w-1.5 h-1.5 rounded-full shrink-0 mt-[7px] ${
          danger ? "bg-red-500" : "bg-[#C9A84C]"
        }`}
      />
      <div>
        <span className="text-[13px] text-gray-700 leading-relaxed">
          {rich(text)}
        </span>
        {sub && <div className="text-[11px] text-slate-400 mt-0.5">{sub}</div>}
      </div>
    </div>
  );
}

function SectionCard({
  title,
  children,
  accent = "#0D1B3E",
}: {
  title: string;
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-black/[0.07] shadow-sm overflow-hidden mb-5">
      <div
        className="flex items-center gap-2 px-5 py-3.5 border-b border-black/[0.05]"
        style={{ background: `${accent}06` }}
      >
        <div
          className="w-[3px] h-[18px] rounded-full"
          style={{ background: accent }}
        />
        <span className="text-[13px] font-bold text-[#0D1B3E]">{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function AlertBox({
  type,
  children,
}: {
  type: "tip" | "warning" | "info";
  children: React.ReactNode;
}) {
  // An alert whose copy was emptied in the CMS is hidden.
  if (!children) return null;
  const cfg = {
    tip: {
      cls: "bg-[#C9A84C]/[0.06] border-[#C9A84C]/25 text-[#8B6914]",
      icon: <Lightbulb size={14} />,
    },
    warning: {
      cls: "bg-red-500/[0.05] border-red-400/20 text-red-600",
      icon: <AlertCircle size={14} />,
    },
    info: {
      cls: "bg-[#0D1B3E]/[0.05] border-[#0D1B3E]/15 text-[#0D1B3E]",
      icon: <Info size={14} />,
    },
  }[type];
  return (
    <div className={`flex gap-2.5 p-3 rounded-xl border mb-4 ${cfg.cls}`}>
      <span className="shrink-0 mt-0.5">{cfg.icon}</span>
      <span className="text-[12px] text-gray-700 leading-relaxed">
        {children}
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// UNIVERSITY CARD
// ─────────────────────────────────────────────────────────────
type ConsortiumUniversity =
  ExamPatternContent["overview"]["universities"][number];

function UniCard({
  uni,
  requiredBadge,
  indiaBadge,
}: {
  uni: ConsortiumUniversity;
  requiredBadge: string;
  indiaBadge: string;
}) {
  const [hovered, setHovered] = useState(false);
  const isIndia = uni.india;
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="shrink-0 w-[185px] rounded-2xl overflow-hidden bg-white cursor-default transition-all duration-300"
      style={{
        border: `1px solid ${hovered ? uni.color + "50" : "rgba(0,0,0,0.08)"}`,
        boxShadow: hovered
          ? `0 12px 32px ${uni.color}22, 0 4px 12px rgba(0,0,0,0.1)`
          : "0 2px 10px rgba(0,0,0,0.06)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      {/* accent bar */}
      <div
        className="h-[3px]"
        style={{
          background: `linear-gradient(90deg, ${uni.color}, ${uni.color}80)`,
        }}
      />
      {/* image */}
      <div className="relative h-[108px] overflow-hidden">
        <img
          src={uni.image}
          alt={plain(uni.name)}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.07)" : "scale(1)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        <span className="absolute bottom-2 left-2 text-[9px] font-semibold text-white/85 bg-black/45 backdrop-blur-sm px-2 py-0.5 rounded-full">
          {uni.founded}
        </span>
        {isIndia && (
          <span className="absolute top-2 right-2 text-[9px] font-bold text-[#0D1B3E] bg-[#C9A84C] px-2 py-0.5 rounded-full">
            {indiaBadge}
          </span>
        )}
      </div>
      {/* body */}
      <div className="p-3 pb-3.5">
        <div
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wide mb-2"
          style={{
            background: `${uni.color}12`,
            border: `1px solid ${uni.color}25`,
            color: uni.color,
          }}
        >
          <Shield size={9} />
          {requiredBadge}
        </div>
        <div className="text-[12px] font-bold text-[#0D1B3E] leading-snug mb-1.5">
          {uni.name}
        </div>
        <div className="flex items-center gap-1">
          <MapPin size={10} className="text-slate-400 shrink-0" />
          <span className="text-[10px] text-slate-400">
            {uni.location}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// TAB PANELS
// ─────────────────────────────────────────────────────────────

// ── OVERVIEW ──────────────────────────────────────────────────
function OverviewPanel({ c }: { c: ExamPatternContent["overview"] }) {
  return (
    <m.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Hero strip */}
      <m.div
        variants={fadeUp}
        className="relative rounded-2xl p-7 overflow-hidden border border-[#C9A84C]/15"
        style={{
          background:
            "linear-gradient(135deg, #0A1628 0%, #0D1B3E 60%, #111D3C 100%)",
          boxShadow: "0 16px 48px rgba(13,27,62,0.2)",
        }}
      >
        <div
          className="absolute -top-10 -right-10 w-48 h-48 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)",
          }}
        />
        <Label text={c.eyebrow} />
        <h3 className="text-[#fff] font-extrabold text-2xl tracking-tight mb-2">
          {rich(c.heading)}
        </h3>
        <p className="text-white/50 text-[13px] leading-relaxed mb-5 max-w-lg">
          {rich(c.text)}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {c.heroStats.map((s, i) => (
            <div
              key={i}
              className="rounded-xl p-3.5 bg-white/[0.06] border border-white/[0.08]"
            >
              <div className="text-[#C9A84C] font-extrabold text-xl leading-none">
                {s.value}
              </div>
              <div className="text-white/40 text-[10px] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </m.div>

      {/* Info chips grid */}
      <m.div
        variants={fadeUp}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {c.facts.map((s, i) => (
          <InfoChip
            key={i}
            icon={iconFor(s.icon, 17)}
            label={s.label}
            value={s.value}
            accent={s.accent}
          />
        ))}
      </m.div>

      {/* Universities carousel */}
      <m.div variants={fadeUp}>
        <div className="rounded-2xl border border-[#C9A84C]/20 overflow-hidden">
          {/* header */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#C9A84C]/12 bg-[#C9A84C]/[0.04]">
            <div className="flex items-center gap-2">
              <div className="w-[3px] h-[18px] rounded-full bg-[#C9A84C]" />
              <span className="text-[13px] font-bold text-[#0D1B3E]">
                {c.universitiesTitle}
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium">
              {c.scrollHint}
            </span>
          </div>
          {/* scrollable row */}
          <div className="px-5 pt-5 pb-2">
            <div className="flex gap-3.5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {c.universities.map((u, i) => (
                <UniCard
                  key={i}
                  uni={u}
                  requiredBadge={c.requiredBadge}
                  indiaBadge={c.indiaBadge}
                />
              ))}
            </div>
          </div>
          {/* footer note */}
          {c.note && (
          <div className="px-5 pb-5">
            <div className="flex gap-2.5 p-3 rounded-xl bg-[#0D1B3E]/[0.04] border border-[#0D1B3E]/10">
              <Info size={14} className="text-[#0D1B3E] shrink-0 mt-0.5" />
              <span className="text-[12px] text-gray-700 leading-relaxed">
                {rich(c.note)}
              </span>
            </div>
          </div>
          )}
        </div>
      </m.div>
    </m.div>
  );
}

// ── SECTION A ─────────────────────────────────────────────────
function SectionAPanel({ c }: { c: ExamPatternContent["sectionA"] }) {
  const [expanded, setExpanded] = useState<number | null>(null);

  const questionTypes = c.questionTypes;

  return (
    <m.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Hero */}
      <m.div
        variants={fadeUp}
        className="rounded-2xl overflow-hidden bg-[#0D1B3E]"
      >
        <div className="p-6 pb-0">
          <Label text={c.eyebrow} />
          <h3 className="text-white font-extrabold text-2xl mb-4">
            {rich(c.heading)}
          </h3>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {c.stats.map((s, i) => (
              <div
                key={i}
                className="rounded-xl p-3 bg-white/[0.06] border border-white/[0.08] text-center"
              >
                <div className="text-[#C9A84C] font-extrabold text-xl leading-none">
                  {s.value}
                </div>
                <div className="text-white/40 text-[10px] mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="px-6 pb-6">
          <div className="text-[10px] text-white/40 mb-2 tracking-wide uppercase">
            {c.weightLabel}
          </div>
          <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
            <m.div
              initial={{ width: 0 }}
              animate={{ width: `${c.weightPercent}%` }}
              transition={{
                duration: 1.2,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #C9A84C, #E8C96A)" }}
            />
          </div>
          <div className="text-[11px] text-[#C9A84C] mt-1.5">
            {rich(c.weightNote)}
          </div>
        </div>
      </m.div>

      {/* Structure */}
      <m.div variants={fadeUp}>
        <SectionCard title={c.structureTitle} accent="#0D1B3E">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="rounded-xl p-3.5 bg-[#0D1B3E]/[0.04] border border-[#0D1B3E]/10 text-center">
              <div className="text-[#0D1B3E] font-extrabold text-3xl">{c.passageCount.value}</div>
              <div className="text-slate-500 text-[11px] mt-1">
                {c.passageCount.label}
              </div>
            </div>
            <div className="rounded-xl p-3.5 bg-[#C9A84C]/[0.06] border border-[#C9A84C]/20 text-center">
              <div className="text-[#C9A84C] font-extrabold text-3xl">{c.questionsPerPassage.value}</div>
              <div className="text-slate-500 text-[11px] mt-1">
                {c.questionsPerPassage.label}
              </div>
            </div>
          </div>
          {c.structurePoints.map((point, i) => (
            <BulletItem key={i} text={point.text} danger={point.danger} />
          ))}
        </SectionCard>
      </m.div>

      {/* Question types accordion */}
      <m.div variants={fadeUp}>
        <div className="text-[13px] font-bold text-[#0D1B3E] mb-3">
          {c.questionTypesTitle}
        </div>
        <div className="space-y-2.5">
          {questionTypes.map((q, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden bg-white transition-all duration-300"
              style={{
                border: `1px solid ${
                  expanded === i ? q.color + "30" : "rgba(0,0,0,0.07)"
                }`,
                boxShadow:
                  expanded === i
                    ? `0 8px 24px ${q.color}12`
                    : "0 2px 8px rgba(0,0,0,0.04)",
              }}
            >
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3.5 bg-transparent border-none cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: q.color }}
                  />
                  <span className="text-[13px] font-bold text-[#0D1B3E]">
                    {q.title}
                  </span>
                </div>
                <ChevronRight
                  size={14}
                  className="text-slate-400 transition-transform duration-200"
                  style={{
                    transform: expanded === i ? "rotate(90deg)" : "none",
                  }}
                />
              </button>
              <AnimatePresence>
                {expanded === i && (
                  <m.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4">
                      <p className="text-[12px] text-gray-600 leading-relaxed mb-2.5">
                        {rich(q.desc)}
                      </p>
                      <div
                        className="p-3 rounded-xl text-[12px] text-gray-700 italic"
                        style={{
                          background: `${q.color}08`,
                          border: `1px solid ${q.color}20`,
                        }}
                      >
                        <div
                          className="text-[9px] font-bold uppercase tracking-wide mb-1"
                          style={{ color: q.color }}
                        >
                          {c.exampleLabel}
                        </div>
                        {q.example}
                      </div>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </m.div>

      <m.div variants={fadeUp} className="space-y-0">
        <AlertBox type="warning">{rich(c.warning)}</AlertBox>
        <AlertBox type="tip">{rich(c.tip)}</AlertBox>
      </m.div>
    </m.div>
  );
}

// ── SECTION B ─────────────────────────────────────────────────
function SectionBPanel({ c }: { c: ExamPatternContent["sectionB"] }) {
  const [activePrompt, setActivePrompt] = useState(0);

  const samplePrompts = c.prompts;
  const evalCriteria = c.criteria;

  const scoreColor = (s: string) =>
    s === "Critical"
      ? "bg-red-500/10 border-red-400/20 text-red-600"
      : s === "High"
      ? "bg-[#C9A84C]/10 border-[#C9A84C]/25 text-[#8B6914]"
      : "bg-[#0D1B3E]/[0.06] border-[#0D1B3E]/12 text-[#0D1B3E]";

  return (
    <m.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Hero */}
      <m.div
        variants={fadeUp}
        className="rounded-2xl p-6 border-0"
        style={{
          background: "linear-gradient(135deg, #8B6914 0%, #C9A84C 100%)",
          boxShadow: "0 12px 36px rgba(201,168,76,0.25)",
        }}
      >
        <Label text={c.eyebrow} />
        <h3 className="text-[#0D1B3E] font-extrabold text-2xl mb-4">
          {rich(c.heading)}
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {c.stats.map((s, i) => (
            <div key={i} className="rounded-xl p-3 bg-black/[0.12] text-center">
              <div className="text-white font-bold md:font-extrabold md:text-xl leading-none">
                {s.value}
              </div>
              <div className="text-white/70 text-[10px] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </m.div>

      <m.div variants={fadeUp}>
        <AlertBox type="warning">{rich(c.warning)}</AlertBox>
      </m.div>

      {/* Essay environment */}
      <m.div variants={fadeUp}>
        <SectionCard title={c.environmentTitle} accent="#C9A84C">
          <div className="grid grid-cols-2 gap-3 mb-4">
            {c.environment.map((s, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-[#C9A84C]/[0.05] border border-[#C9A84C]/20"
              >
                <div className="flex items-center gap-1.5 mb-1.5 text-[#C9A84C]">
                  {iconFor(s.icon, 14)}
                  <span className="text-[10px] font-semibold text-[#8B6914]">
                    {s.label}
                  </span>
                </div>
                <div className="text-[13px] font-bold text-[#0D1B3E]">
                  {s.value}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>
          <AlertBox type="tip">{rich(c.environmentTip)}</AlertBox>
        </SectionCard>
      </m.div>

      {/* Word count */}
      <m.div variants={fadeUp}>
        <SectionCard title={c.wordCountTitle} accent="#0D1B3E">
          <div className="mb-4">
            <div className="flex justify-between mb-1.5">
              <span className="text-[11px] text-slate-400">{c.wordScale.shortLabel}</span>
              <span className="text-[11px] text-slate-400">{c.wordScale.longLabel}</span>
            </div>
            <div className="relative h-2.5 rounded-full bg-black/[0.06] overflow-hidden">
              <div
                className="absolute left-[35%] w-[32%] h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, #C9A84C, #E8C96A)",
                }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[10px] text-red-500">{c.wordScale.minLabel}</span>
              <span className="text-[10px] font-bold text-[#C9A84C]">
                {c.wordScale.optimalLabel}
              </span>
              <span className="text-[10px] text-red-500">{c.wordScale.maxLabel}</span>
            </div>
          </div>
          {c.wordCountPoints.map((point, i) => (
            <BulletItem key={i} text={point.text} danger={point.danger} />
          ))}
        </SectionCard>
      </m.div>

      {/* Eval criteria */}
      <m.div variants={fadeUp}>
        <SectionCard title={c.criteriaTitle} accent="#1A5276">
          <div className="divide-y divide-black/[0.05]">
            {evalCriteria.map((item, i) => (
              <div
                key={i}
                className="flex justify-between items-start py-2.5 gap-3"
              >
                <div className="flex-1">
                  <div className="text-[13px] font-bold text-[#0D1B3E] mb-0.5">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-500">{rich(item.desc)}</div>
                </div>
                <div
                  className={`shrink-0 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${scoreColor(
                    item.score,
                  )}`}
                >
                  {item.score}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </m.div>

      {/* Sample prompts */}
      <m.div variants={fadeUp}>
        <SectionCard title={c.promptsTitle} accent="#6C1F6E">
          <div className="flex flex-wrap gap-2 mb-4">
            {samplePrompts.map((_, i) => (
              <button
                key={i}
                onClick={() => setActivePrompt(i)}
                className="px-3 py-1 rounded-full text-[11px] font-semibold border transition-all duration-200 cursor-pointer"
                style={{
                  background:
                    activePrompt === i ? "#6C1F6E" : "rgba(108,31,110,0.07)",
                  color: activePrompt === i ? "#fff" : "#6C1F6E",
                  border: `1px solid ${
                    activePrompt === i ? "#6C1F6E" : "rgba(108,31,110,0.2)"
                  }`,
                }}
              >
                {c.promptButton.replace(/\{n\}/g, String(i + 1))}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <m.div
              key={activePrompt}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="p-4 rounded-xl bg-[#6C1F6E]/[0.05] border border-[#6C1F6E]/15"
            >
              <div className="text-[9px] font-bold tracking-wider uppercase text-[#6C1F6E] mb-2">
                {c.promptLabel}
              </div>
              <p className="text-[14px] font-semibold text-[#0D1B3E] leading-snug">
                {rich(samplePrompts[activePrompt])}
              </p>
            </m.div>
          </AnimatePresence>
        </SectionCard>
      </m.div>
    </m.div>
  );
}

// ── SCORING ───────────────────────────────────────────────────
function ScoringPanel({ c }: { c: ExamPatternContent["scoring"] }) {
  const uniScoring = c.universities;

  return (
    <m.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Score overview */}
      <m.div
        variants={fadeUp}
        className="rounded-2xl overflow-hidden border border-[#C9A84C]/15 bg-[#0D1B3E]"
        style={{ boxShadow: "0 16px 40px rgba(13,27,62,0.2)" }}
      >
        <div className="p-6 border-b border-white/[0.06]">
          <Label text={c.eyebrow} />
          <h3 className="text-white font-extrabold text-xl mb-2">
            {rich(c.heading)}
          </h3>
          <p className="text-white/50 text-[13px] leading-relaxed">
            {rich(c.text)}
          </p>
        </div>
        <div className="grid grid-cols-3 divide-x divide-white/[0.06]">
          {c.stats.map((s, i) => (
            <div key={i} className="p-5">
              <div className="text-[#C9A84C] font-extrabold md:text-2xl leading-none">
                {s.value}
              </div>
              <div className="text-white text-[11px] font-bold mt-1.5">
                {s.label}
              </div>
              <div className="text-white/40 text-[10px] mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>
      </m.div>

      <m.div variants={fadeUp}>
        <AlertBox type="tip">{rich(c.tip)}</AlertBox>
      </m.div>

      <m.div variants={fadeUp} className="space-y-3">
        <div className="text-[13px] font-bold text-[#0D1B3E]">
          {c.policiesTitle}
        </div>
        {uniScoring.map((u, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden bg-white border border-black/[0.07] shadow-sm"
          >
            <div
              className="flex items-center gap-2 px-4 py-3 border-b border-black/[0.05]"
              style={{ background: `${u.color}06` }}
            >
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: u.color }}
              />
              <span className="text-[13px] font-bold text-[#0D1B3E]">
                {u.name}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 p-4">
              <div>
                <div className="text-[9px] font-bold tracking-wider uppercase text-slate-400 mb-1">
                  {c.sectionALabel}
                </div>
                <div className="text-[12px] text-[#0D1B3E] leading-relaxed">
                  {rich(u.sectionA)}
                </div>
              </div>
              <div>
                <div className="text-[9px] font-bold tracking-wider uppercase text-slate-400 mb-1">
                  {c.sectionBLabel}
                </div>
                <div className="text-[12px] text-[#0D1B3E] leading-relaxed">
                  {rich(u.sectionB)}
                </div>
              </div>
            </div>
            <div className="px-4 pb-4">
              <div
                className="px-3 py-2 rounded-lg text-[11px]"
                style={{
                  background: `${u.color}08`,
                  border: `1px solid ${u.color}20`,
                }}
              >
                <span className="font-semibold" style={{ color: u.color }}>
                  {c.keyLabel}{" "}
                </span>
                <span className="text-gray-700">{rich(u.keyPoint)}</span>
              </div>
            </div>
          </div>
        ))}
      </m.div>
    </m.div>
  );
}

// ── LOGISTICS ─────────────────────────────────────────────────
function LogisticsPanel({ c }: { c: ExamPatternContent["logistics"] }) {
  const deadlines = c.deadlines;
  const cities = c.cities;

  return (
    <m.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      <m.div variants={fadeUp} className="grid grid-cols-2 gap-3">
        {c.facts.map((fact, i) => (
          <DarkChip
            key={i}
            icon={iconFor(fact.icon, 16)}
            label={fact.label}
            value={fact.value}
          />
        ))}
      </m.div>

      <m.div variants={fadeUp}>
        <AlertBox type="info">{rich(c.feeNote)}</AlertBox>
      </m.div>

      {/* Cities */}
      <m.div variants={fadeUp}>
        <SectionCard
          title={c.citiesTitle}
          accent="#0D1B3E"
        >
          <div className="flex flex-wrap gap-2">
            {cities.map((city, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0D1B3E]/[0.05] border border-[#0D1B3E]/12"
              >
                <MapPin size={10} className="text-[#C9A84C]" />
                <span className="text-[12px] font-semibold text-[#0D1B3E]">
                  {city}
                </span>
              </div>
            ))}
            <div className="px-3 py-1 rounded-full bg-[#C9A84C]/[0.08] border border-[#C9A84C]/20">
              <span className="text-[12px] font-semibold text-[#8B6914]">
                {c.moreCities}
              </span>
            </div>
          </div>
        </SectionCard>
      </m.div>

      {/* Test day rules */}
      <m.div variants={fadeUp}>
        <SectionCard title={c.rulesTitle} accent="#DC2626">
          {c.rules.map((rule, i) => (
            <BulletItem key={i} text={rule.text} danger={rule.danger} />
          ))}
        </SectionCard>
      </m.div>

      {/* Deadline table */}
      <m.div variants={fadeUp}>
        <div className="text-[13px] font-bold text-[#0D1B3E] mb-3">
          {c.deadlinesTitle}
        </div>
        <div className="rounded-2xl border border-black/8 bg-white overflow-hidden">
          {/* Added this wrapper for horizontal scrolling on mobile */}
          <div className="w-full overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
            {/* Forces a minimum width to prevent text cramping */}
            <div className="min-w-150">
              {/* Header Row */}
              <div className="grid grid-cols-4 gap-2 px-4 py-2.5 bg-[#0D1B3E]">
                {[
                  c.deadlineColumns.institution,
                  c.deadlineColumns.registration,
                  c.deadlineColumns.test,
                  c.deadlineColumns.ucas,
                ].map((h, i) => (
                  <div
                    key={i}
                    className="text-[10px] font-bold text-[#C9A84C] uppercase tracking-wide"
                  >
                    {h}
                  </div>
                ))}
              </div>

              {/* Data Rows */}
              {deadlines.map((d, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-4 gap-2 px-4 py-3 ${
                    i < deadlines.length - 1
                      ? "border-b border-black/5"
                      : ""
                  } ${i % 2 !== 0 ? "bg-black/1.5" : ""}`}
                >
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: d.color }}
                    />
                    <span className="text-[12px] font-bold text-[#0D1B3E]">
                      {d.target}
                    </span>
                  </div>
                  {[d.registration, d.test, d.ucas].map((v, j) => (
                    <div key={j} className="text-[11px] text-slate-500">
                      {v}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-3">
          <AlertBox type="warning">{rich(c.deadlineWarning)}</AlertBox>
        </div>
      </m.div>
    </m.div>
  );
}

// ── STRATEGY ─────────────────────────────────────────────────
function StrategyPanel({ c }: { c: ExamPatternContent["strategy"] }) {
  const resources = c.resources;
  const challenges = c.challenges;

  const priorityStyle = (p: string) =>
    p === "Essential"
      ? "bg-[#C9A84C]/10 border-[#C9A84C]/30 text-[#8B6914]"
      : p === "High"
      ? "bg-[#0D1B3E]/[0.07] border-[#0D1B3E]/15 text-[#0D1B3E]"
      : "bg-black/[0.04] border-black/10 text-slate-500";

  return (
    <m.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      <m.div variants={fadeUp}>
        <AlertBox type="warning">{rich(c.warning)}</AlertBox>
      </m.div>

      {/* Indian-specific challenges */}
      <m.div variants={fadeUp}>
        <SectionCard
          title={c.challengesTitle}
          accent="#DC2626"
        >
          <div className="divide-y divide-black/[0.06]">
            {challenges.map((item, i) => (
              <div key={i} className="py-3">
                <div className="flex items-start gap-2 mb-1.5">
                  <AlertCircle
                    size={13}
                    className="text-red-500 shrink-0 mt-0.5"
                  />
                  <span className="text-[13px] font-bold text-[#0D1B3E]">
                    {item.challenge}
                  </span>
                </div>
                <div className="flex items-start gap-2 pl-5">
                  <ArrowRight
                    size={11}
                    className="text-[#C9A84C] shrink-0 mt-1"
                  />
                  <span className="text-[12px] text-gray-600 leading-relaxed">
                    {rich(item.solution)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </m.div>

      {/* Active reading */}
      <m.div variants={fadeUp}>
        <SectionCard
          title={c.readingTitle}
          accent="#C9A84C"
        >
          <p className="text-[13px] text-gray-600 leading-relaxed mb-3">
            {rich(c.readingIntro)}
          </p>
          <div className="space-y-2.5">
            {c.readingQuestions.map((item, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-[#C9A84C]/[0.05] border border-[#C9A84C]/15"
              >
                <div className="text-[11px] font-bold text-[#8B6914] mb-1">
                  {item.question}
                </div>
                <div className="text-[12px] text-gray-700 leading-relaxed">
                  {rich(item.answer)}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </m.div>

      {/* Resources */}
      <m.div variants={fadeUp}>
        <div className="text-[13px] font-bold text-[#0D1B3E] mb-3">
          {c.resourcesTitle}
        </div>
        <div className="space-y-2">
          {resources.map((r, i) => (
            <div
              key={i}
              className="flex gap-3 p-3.5 rounded-2xl bg-white border border-black/[0.07] shadow-sm items-start"
            >
              <div
                className={`shrink-0 mt-0.5 px-2 py-0.5 rounded-full border text-[9px] font-bold ${priorityStyle(
                  r.priority,
                )}`}
              >
                {r.priority}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <span className="text-[13px] font-bold text-[#0D1B3E]">
                    {r.name}
                  </span>
                  <span className="text-[10px] text-slate-400">· {r.type}</span>
                </div>
                <div className="text-[12px] text-slate-500 leading-relaxed">
                  {rich(r.desc)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </m.div>

      {/* JGLS advantage */}
      <m.div variants={fadeUp}>
        <div
          className="rounded-2xl p-5 border border-[#C9A84C]/20"
          style={{
            background: "linear-gradient(135deg, #0D1B3E 0%, #162447 100%)",
          }}
        >
          <div className="flex gap-3 items-start">
            <Zap size={16} className="text-[#C9A84C] shrink-0 mt-0.5" />
            <div>
              <div className="text-[13px] font-bold text-white mb-1.5">
                {c.dualEntryTitle}
              </div>
              <p className="text-[12px] text-white/60 leading-relaxed">
                {rich(c.dualEntryText)}
              </p>
            </div>
          </div>
        </div>
      </m.div>
    </m.div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────
export default function LNATExamPattern({
  content,
}: {
  content: ExamPatternContent;
}) {
  const c = content;
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });

  const panels: Record<TabId, React.ReactNode> = {
    overview: <OverviewPanel c={c.overview} />,
    sectionA: <SectionAPanel c={c.sectionA} />,
    sectionB: <SectionBPanel c={c.sectionB} />,
    scoring: <ScoringPanel c={c.scoring} />,
    logistics: <LogisticsPanel c={c.logistics} />,
    strategy: <StrategyPanel c={c.strategy} />,
  };

  return (
    <section
      id="exam-pattern"
      ref={ref}
      className="relative w-full overflow-hidden bg-[#F7F3EC]"
    >
      <style>{`* { font-family: var(--font-poppins), sans-serif; }`}</style>

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none [background-image:radial-gradient(circle,rgba(13,27,62,0.04)_1px,transparent_1px)] [background-size:26px_26px]" />
      {/* Gold glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {/* AEO Key Facts Semantic Table & Content Extractability (Visually Hidden) */}
        <div className="sr-only">
          <table>
            <caption>{c.keyFacts.caption}</caption>
            <tbody>
              {c.keyFacts.rows.map((row, i) => (
                <tr key={i}>
                  <th scope="row">{row.label}</th>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <article>
            {c.keyFacts.sections.map((section, i) => (
              <React.Fragment key={i}>
                <h3>{section.heading}</h3>
                <p>{rich(section.text)}</p>
              </React.Fragment>
            ))}
          </article>
        </div>

        {/* Heading */}
        <m.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#C9A84C]/40" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#C9A84C]">
              {c.eyebrow}
            </span>
            <div className="h-px w-8 bg-[#C9A84C]/40" />
          </div>
          <h2
            className="font-extrabold text-[#0D1B3E] tracking-tight leading-tight mb-3"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
          >
            {rich(c.heading, {
              hl: "bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] bg-clip-text text-transparent",
            })}
          </h2>
          <p className="text-slate-500 leading-relaxed max-w-xl mx-auto text-[14px]">
            {rich(c.intro)}
          </p>
        </m.div>

        {/* Tab bar */}
        <m.div
          variants={fadeUp}
          custom={0.15}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex justify-around gap-1.5 p-1.5 rounded-2xl mb-8 bg-white/80 backdrop-blur-sm border border-black/[0.07] shadow-md overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-none cursor-pointer whitespace-nowrap shrink-0 text-[12px] font-bold transition-all duration-250"
              style={{
                background: activeTab === tab.id ? "#0D1B3E" : "transparent",
                color: activeTab === tab.id ? "#fff" : "#64748B",
                boxShadow:
                  activeTab === tab.id
                    ? "0 4px 12px rgba(13,27,62,0.25)"
                    : "none",
              }}
            >
              <span
                style={{ color: activeTab === tab.id ? "#C9A84C" : "#94A3B8" }}
              >
                {tab.icon}
              </span>
              {c[tab.id].tabLabel}
            </button>
          ))}
        </m.div>

        {/* Panel */}
        <div className="max-w-3xl lg:max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <m.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {panels[activeTab]}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

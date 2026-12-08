"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { m, useInView } from "framer-motion";
import { ShieldCheck, MapPin, ArrowUpRight } from "lucide-react";
import { rich } from "@/lib/pages/rich";
import type { HomeTopContent } from "@/app/home-content/top";

// ─────────────────────────────────────────────────────────────
// Copy lives in app/home-content/top.ts (`trustedUniversities`), editable
// through the CMS. Card images are local, pre-cropped to 2× the card size
// where possible.
// ─────────────────────────────────────────────────────────────

type TrustedContent = HomeTopContent["trustedUniversities"];
type University = TrustedContent["universities"][number];

const GOLD_GRADIENT_TEXT: React.CSSProperties = {
  background: "linear-gradient(135deg, #C9A84C, #E8C96A)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

/** `==words==` in a heading → the gold gradient span; the rest stays plain text. */
const goldText = (text: string) =>
  text
    .split(/==(.+?)==/)
    .map((part, i) =>
      i % 2 ? (
        <span key={i} style={GOLD_GRADIENT_TEXT}>
          {part}
        </span>
      ) : (
        part
      ),
    )
    .filter((part) => part !== "");

// ─────────────────────────────────────────────────────────────
// Card
// ─────────────────────────────────────────────────────────────

const UniversityCard = ({
  university,
  requiredLabel,
}: {
  university: University;
  requiredLabel: string;
}) => (
  <div
    className="relative shrink-0 w-65 rounded-2xl overflow-hidden group cursor-pointer select-none"
    style={{
      border: "1px solid rgba(0,0,0,0.07)",
      background: "#fff",
      boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
      transition: "box-shadow 0.3s, transform 0.3s",
    }}
    onMouseEnter={(e) => {
      (e.currentTarget as HTMLDivElement).style.boxShadow =
        "0 12px 40px rgba(0,0,0,0.13)";
      (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
    }}
    onMouseLeave={(e) => {
      (e.currentTarget as HTMLDivElement).style.boxShadow =
        "0 2px 16px rgba(0,0,0,0.06)";
      (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
    }}
  >
    {/* Top accent bar */}
    <div
      className="absolute top-0 left-0 right-0 h-0.75 z-10"
      style={{ background: university.accent }}
    />

    {/* Image */}
    <div className="relative w-full h-27.5 overflow-hidden">
      <Image
        src={university.image}
        alt={university.name}
        fill
        sizes="260px"
        quality={60}
        // uclpress.co.uk refuses server-side fetches, so it can't go through
        // the optimizer and is requested straight from the browser instead.
        unoptimized={university.image.startsWith("http")}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        draggable={false}
      />
      {/* Overlay gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)",
        }}
      />
      {/* Founded badge */}
      <div
        className="absolute bottom-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-semibold text-white"
        style={{
          background: "rgba(0,0,0,0.45)",
          backdropFilter: "blur(6px)",
          fontFamily: "var(--font-poppins), sans-serif",
        }}
      >
        {university.founded}
      </div>
      {/* Arrow icon top-right */}
      <div
        className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(6px)",
        }}
      >
        <ArrowUpRight size={14} className="text-white" />
      </div>
    </div>

    {/* Body */}
    <div className="p-3 pt-3" style={{ background: university.tint }}>
      {/* LNAT badge */}
      <div className="flex items-center justify-between mb-2.5">
        <div
          className="flex items-center gap-1.5 px-2 py-0.5 rounded-full"
          style={{
            background: `${university.accent}15`,
            border: `1px solid ${university.accent}25`,
          }}
        >
          <ShieldCheck size={11} style={{ color: university.accent }} />
          <span
            className="text-[9px] font-bold uppercase tracking-wider"
            style={{
              color: university.accent,
              fontFamily: "var(--font-poppins), sans-serif",
            }}
          >
            {requiredLabel}
          </span>
        </div>
        <span
          className="text-[10px] font-semibold"
          style={{
            color: university.accent,
            fontFamily: "var(--font-poppins), sans-serif",
          }}
        >
          {university.rank}
        </span>
      </div>

      {/* Name */}
      <h3
        className="font-bold text-[#0F172A] mb-1.5 leading-snug"
        style={{ fontSize: "14px", fontFamily: "var(--font-poppins), sans-serif" }}
      >
        {university.name}
      </h3>

      {/* Location */}
      <div className="flex items-center gap-1.5">
        <MapPin size={11} className="text-gray-400" />
        <span
          className="text-[11px] text-gray-400"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          {university.location}
        </span>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// Infinite carousel row
// ─────────────────────────────────────────────────────────────

const CarouselRow = ({
  items,
  requiredLabel,
  direction = 1,
  speed = 35,
}: {
  items: University[];
  requiredLabel: string;
  direction?: 1 | -1;
  speed?: number;
}) => {
  // Triple the items for a seamless infinite loop
  const repeated = [...items, ...items, ...items];
  const totalCards = items.length;
  // Card width 260 + gap 20 = 280px
  const totalWidth = totalCards * 280;

  return (
    <div
      className="overflow-hidden w-full"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <m.div
        className="flex gap-5"
        animate={{ x: direction === 1 ? [-totalWidth, 0] : [0, -totalWidth] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        style={{ width: `${repeated.length * 280}px` }}
      >
        {repeated.map((uni, i) => (
          <UniversityCard
            key={`${uni.name}-${i}`}
            university={uni}
            requiredLabel={requiredLabel}
          />
        ))}
      </m.div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Section heading
// ─────────────────────────────────────────────────────────────

const SectionHeading = ({ content }: { content: TrustedContent }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref} className="flex flex-col items-center text-center mb-7">
      <m.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 mb-3"
      >
        <div className="h-px w-10 bg-[#C9A84C]/40" />
        <span
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A84C]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          {content.eyebrow}
        </span>
        <div className="h-px w-10 bg-[#C9A84C]/40" />
      </m.div>

      <m.h2
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="text-[#0F172A] mb-3 leading-tight"
        style={{
          fontSize: "clamp(1.3rem, 2.4vw, 1.9rem)",
          fontWeight: 700,
          fontFamily: "var(--font-poppins), sans-serif",
        }}
      >
        {goldText(content.title)}
      </m.h2>

      <m.p
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-slate-500 max-w-lg leading-relaxed"
        style={{ fontSize: "14px", fontFamily: "var(--font-poppins), sans-serif" }}
      >
        {rich(content.text)}
      </m.p>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────

export default function TrustedUniversities({
  content,
}: {
  content: TrustedContent;
}) {
  return (
    <section
      className="relative py-8 lg:py-10 overflow-hidden"
      style={{ background: "#FDFBF7" }}
    >
      {/* Subtle dot grid bg */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #0F172A 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Faint gold radial glow top-center */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "600px",
          height: "300px",
          background:
            "radial-gradient(ellipse, rgba(201,168,76,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10">
        {/* Heading — constrained */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading content={content} />
        </div>

        {/* Carousels — full bleed */}
        <div className="flex flex-col gap-4">
          <CarouselRow
            items={content.universities}
            requiredLabel={content.requiredLabel}
            direction={1}
            speed={40}
          />
          <CarouselRow
            items={[...content.universities].reverse()}
            requiredLabel={content.requiredLabel}
            direction={-1}
            speed={50}
          />
        </div>

        {/* Bottom stat strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-7">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {content.stats.map((s, i) => (
              <div
                key={i}
                className="flex flex-col items-center px-5 py-2 rounded-xl"
                style={{
                  border: "1px solid rgba(201,168,76,0.2)",
                  background: "rgba(201,168,76,0.04)",
                  minWidth: "130px",
                }}
              >
                <span
                  className="font-bold text-[#0D1B3E]"
                  style={{
                    fontSize: "18px",
                    fontFamily: "var(--font-poppins), sans-serif",
                  }}
                >
                  {s.value}
                </span>
                <span
                  className="text-slate-500"
                  style={{
                    fontSize: "11px",
                    fontFamily: "var(--font-poppins), sans-serif",
                  }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </m.div>
        </div>
      </div>
    </section>
  );
}

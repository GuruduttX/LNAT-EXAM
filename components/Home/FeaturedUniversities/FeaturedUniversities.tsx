"use client";

import React, { useRef } from "react";
import { m, useInView, Variants } from "framer-motion";
import {
  ShieldCheck,
  MapPin,
  Trophy,
  CalendarClock,
  type LucideIcon,
} from "lucide-react";
import { plain, rich } from "@/lib/pages/rich";
import type { HomeBottomContent } from "@/app/home-content/bottom";

// --- Subcomponent Imports ---
import SectionHeading from "./SectionHeading";
import UniversityHeroCard from "./UniversityHeroCard";
import UniversityGrid, {
  type FeaturedUniversityCardData,
} from "./UniversityGrid";
import UniversityMeta, { MetaItem } from "./UniversityMeta";

// Copy lives in app/home-content/bottom.ts (`featuredUniversities`), editable
// through the CMS. The grid's cards are the featured universities from the database.
type FeaturedUniversitiesContent = HomeBottomContent["featuredUniversities"];

/** Icons a spotlight meta item can name (`spotlight.meta[].icon`); anything else shows the shield. */
const META_ICONS: Record<string, LucideIcon> = {
  "shield-check": ShieldCheck,
  "map-pin": MapPin,
  trophy: Trophy,
  "calendar-clock": CalendarClock,
};

// --- Animation Variants ---

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      ease: "easeOut",
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

// --- Component ---

interface FeaturedUniversitiesProps {
  universities: FeaturedUniversityCardData[];
  content: FeaturedUniversitiesContent;
}

export default function FeaturedUniversities({
  universities,
  content: c,
}: FeaturedUniversitiesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-5% 0px" });

  // Dedicated Metadata for the Oxford Visual Highlight Panel
  const oxfordMeta: MetaItem[] = c.spotlight.meta.map((item, i) => ({
    id: `spotlight-${i}`,
    icon: META_ICONS[item.icon] ?? ShieldCheck,
    label: item.label,
    value: item.value || undefined,
    isHighlight: item.highlight || undefined,
  }));

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FDFBF7] py-10 md:py-20 lg:py-10 overflow-hidden border-b border-[#0F172A]/5"
    >
      {/* Delicate Architectural Top Divider Rule */}
      <div className="absolute top-0 left-6 right-6 h-px bg-[#0F172A]/5" />

      <m.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col"
      >
        {/* 1. Header Area - Compact positioning */}
        <m.div variants={fadeUpVariants} className="mb-10 md:mb-12">
          <SectionHeading
            badge={c.badge}
            title={rich(c.heading)}
            description={c.description}
            align="center"
          />
        </m.div>

        {/* 2. Visual Centerpiece: Immersive Hero Card */}
        <m.div variants={fadeUpVariants} className="mb-10 md:mb-12">
          <div className="flex flex-col gap-4">
            <UniversityHeroCard
              name={c.spotlight.name}
              location={c.spotlight.location}
              description={c.spotlight.description}
              imageUrl={c.spotlight.image}
              imageAlt={plain(c.spotlight.imageAlt)}
              ranking={c.spotlight.ranking || undefined}
              lnatRequired={c.spotlight.showRequiredBadge}
              requiredLabel={c.requiredLabel}
              ctaText={c.spotlight.ctaLabel}
            />

            {/* Embedded Premium Institutional Meta bar directly below the Hero Card for added data structure */}
            <div className="w-full bg-white rounded-xl border border-[#0F172A]/5 p-4 flex items-center justify-between shadow-[0_2px_12px_-4px_rgba(0,0,0,0.02)]">
              <span className="text-xs font-serif text-[#0F172A] hidden sm:inline">
                {c.spotlight.metaTitle}
              </span>
              <UniversityMeta
                items={oxfordMeta}
                className="w-full sm:w-auto justify-start sm:justify-end"
              />
            </div>
          </div>
        </m.div>

        {/* 3. Reusable Asymmetric Editorial Grid Showcase */}
        <m.div variants={fadeUpVariants}>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <h4 className="text-xs font-medium tracking-[0.15em] uppercase text-[#0F172A]/60">
                {c.gridTitle}
              </h4>
              <div className="flex-grow h-[1px] bg-[#0F172A]/5" />
            </div>

            <UniversityGrid universities={universities} labels={c} />
          </div>
        </m.div>
      </m.div>
    </section>
  );
}

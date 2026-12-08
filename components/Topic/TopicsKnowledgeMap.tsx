import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarClock,
  Compass,
  FileText,
  GraduationCap,
  MapPinned,
  type LucideIcon,
} from "lucide-react";

import type { TopicsIndexContent } from "@/app/topics/content";
import { rich } from "@/lib/pages/rich";

const HL =
  "bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] bg-clip-text text-transparent";

/** Icons a topic group can name (content.ts `knowledgeMap.groups[].icon`); anything else shows the open book. */
const ICONS: Record<string, LucideIcon> = {
  "book-open-check": BookOpenCheck,
  "calendar-clock": CalendarClock,
  "graduation-cap": GraduationCap,
  "file-text": FileText,
  compass: Compass,
  "map-pinned": MapPinned,
};

interface TopicsKnowledgeMapProps {
  content: TopicsIndexContent["knowledgeMap"];
}

export default function TopicsKnowledgeMap({
  content,
}: TopicsKnowledgeMapProps) {
  return (
    <section className="relative overflow-hidden border-b border-black/[0.05] bg-white px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]
          [background-image:radial-gradient(circle,rgba(13,27,62,1)_1px,transparent_1px)]
          [background-size:24px_24px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px]">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <div className="mb-4 flex items-center justify-center gap-3 md:justify-start">
              <div className="h-px w-6 bg-[#C9A84C]/40 md:hidden" />
              <p className="text-center text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A84C] md:text-start">
                {content.eyebrow}
              </p>
              <div className="h-px w-8 bg-[#C9A84C]/40" />
            </div>

            <h2 className="text-center text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight text-[#0D1B3E] md:text-start">
              {rich(content.heading, { hl: HL })}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-[14px] leading-relaxed text-slate-500 md:mx-0 md:text-start">
              {rich(content.text)}
            </p>

            <div className="mt-6 rounded-2xl border border-[#C9A84C]/20 bg-[#F7F3EC] p-5">
              <div className="flex items-center justify-center gap-2 text-[#0D1B3E] md:justify-start">
                <MapPinned className="h-4 w-4 text-[#C9A84C]" />
                <p className="text-[11px] font-bold uppercase tracking-[0.16em]">
                  {content.startTitle}
                </p>
              </div>
              <p className="mt-3 text-center text-[13px] leading-6 text-slate-600 md:text-start">
                {rich(content.startText)}
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {content.groups.map((group) => {
              const Icon = ICONS[group.icon] ?? BookOpenCheck;

              return (
                <article
                  key={group.title}
                  className="flex h-full flex-col rounded-2xl border border-black/[0.07] bg-[#FDFBF7] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0D1B3E] text-[#C9A84C]">
                      <Icon size={18} strokeWidth={1.7} />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-extrabold text-[#0D1B3E]">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-[12px] leading-5 text-slate-500">
                        {rich(group.description)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {group.links.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex items-start justify-between gap-3 rounded-xl border border-black/[0.05] bg-white px-4 py-3 transition-colors hover:border-[#C9A84C]/30"
                      >
                        <span>
                          <span className="block text-[13px] font-bold text-[#0D1B3E]">
                            {item.label}
                          </span>
                          <span className="mt-1 block text-[11px] leading-5 text-slate-500">
                            {item.note}
                          </span>
                        </span>
                        <ArrowRight
                          size={14}
                          className="mt-1 shrink-0 text-[#C9A84C] transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { CalendarClock, GraduationCap, Landmark } from "lucide-react";
import { rich } from "@/lib/pages/rich";
import type { HowToApplyContent } from "@/app/how-to-apply/content";

export default function ApplyDeadlines({ content }: { content: HowToApplyContent["deadlines"] }) {
  return (
    <section className="relative overflow-hidden border-b border-black/[0.07] bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <div>
          <div className="mb-4 flex items-center justify-center gap-3 md:justify-start">
            <div className="h-px w-6 bg-[#C9A84C]/40 md:hidden" />
            <p className="text-center text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A84C] md:text-start">
              {content.eyebrow}
            </p>
            <div className="h-px w-8 bg-[#C9A84C]/40" />
          </div>
          <h2 className="text-center text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight text-[#0D1B3E] md:text-start">
            {rich(content.heading, { hl: "bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] bg-clip-text text-transparent" })}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-[14px] leading-relaxed text-slate-500 md:mx-0 md:text-start">
            {rich(content.text)}
          </p>

          <div className="mt-6 rounded-2xl border border-[#C9A84C]/20 bg-[#F7F3EC] p-5">
            <div className="flex items-center justify-center gap-2 text-[#0D1B3E] md:justify-start">
              <GraduationCap className="h-4 w-4 text-[#C9A84C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.16em]">
                {content.jglsTitle}
              </p>
            </div>
            <p className="mt-3 text-center text-[13px] leading-6 text-slate-600 md:text-start">
              {rich(content.jglsText)}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-black/[0.07] bg-[#FDFBF7] shadow-[0_16px_40px_rgba(13,27,62,0.08)]">
          <div className="flex items-center gap-3 border-b border-black/[0.06] bg-[#0D1B3E] px-5 py-4 text-white">
            <CalendarClock className="h-5 w-5 text-[#C9A84C]" />
            <h3 className="text-[15px] font-bold">{content.tableTitle}</h3>
          </div>
          <div className="divide-y divide-black/[0.06]">
            {content.rows.map((row, i) => (
              <div
                key={i}
                className="grid gap-2 px-5 py-4 md:grid-cols-[180px_1fr]"
              >
                <div className="flex items-center gap-2 text-[12px] font-bold text-[#0D1B3E]">
                  <Landmark className="h-4 w-4 text-[#C9A84C]" />
                  {row.date}
                </div>
                <p className="text-[13px] leading-6 text-slate-600">
                  {rich(row.milestone)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

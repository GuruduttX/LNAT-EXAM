"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import EnquiryPopupForm from "@/utils/EnquiryForm";

/* The enquiry call-to-action at the end of a custom page: opens the site's enquiry form (source "custom-page"). */
export default function CustomPageEnquiry() {
  const [open, setOpen] = useState(false);
  return (
    <section id="enquiry" className="scroll-mt-24 border-t border-black/[0.07] bg-[#FDFBF7] px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#C9A84C]/15 bg-[#0D1B3E] px-6 py-10 text-center shadow-[0_16px_40px_rgba(13,27,62,0.18)] sm:px-12">
        <MessageCircle size={28} className="mx-auto text-[#C9A84C]" aria-hidden="true" />
        <h2 className="mt-4 text-[clamp(1.4rem,2.6vw,2rem)] font-extrabold leading-tight text-white">Talk to an LNAT mentor</h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-white/70">
          Share your target universities and test date, and we will suggest the right next step for your LNAT preparation.
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-6 py-3.5 text-[13px] font-bold text-[#0D1B3E] transition-colors hover:bg-[#d8b95e]"
        >
          Book a free consultation
          <ArrowRight size={15} />
        </button>
      </div>
      <EnquiryPopupForm isOpen={open} onClose={() => setOpen(false)} source="custom-page" />
    </section>
  );
}

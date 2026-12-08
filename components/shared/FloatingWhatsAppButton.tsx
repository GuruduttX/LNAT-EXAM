"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import type { SiteChromeContent } from "@/utils/siteChrome.content";

// Copy: the CMS "site-chrome" page (utils/siteChrome.content.ts, `whatsappButton`),
// read in app/layout.tsx and passed in as the `content` prop. Its `link` is
// {{BRAND.whatsappUrl}}, filled in from the site settings before it gets here.

/** The chat link with the prefilled message added as ?text=... ("#" when there is no link). */
function whatsappHrefOf(link: string, message: string): string {
  if (!link) return "#";
  if (!message) return link;
  return `${link}${link.includes("?") ? "&" : "?"}text=${encodeURIComponent(message)}`;
}

export default function FloatingWhatsAppButton({
  content: c,
}: {
  content: SiteChromeContent["whatsappButton"];
}) {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const whatsappHref = whatsappHrefOf(c.link.trim(), c.message.trim());
  const hasWhatsappNumber = whatsappHref !== "#";

  return (
    <a
      href={whatsappHref}
      target={hasWhatsappNumber ? "_blank" : undefined}
      rel={hasWhatsappNumber ? "noreferrer" : undefined}
      aria-label={c.ariaLabel}
      aria-disabled={!hasWhatsappNumber}
      onClick={(event) => {
        if (!hasWhatsappNumber) {
          event.preventDefault();
        }
      }}
      className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-white shadow-[0_14px_32px_rgba(13,27,62,0.22)] transition-all duration-300 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16 ${
        hasWhatsappNumber
          ? "hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(13,27,62,0.28)]"
          : "cursor-not-allowed opacity-60"
      }`}
    >
      <span className="absolute inset-0 rounded-full bg-green-400/20 blur-md" />
      <Image
        src={c.iconSrc}
        alt=""
        width={44}
        height={44}
        className="relative h-10 w-10 object-contain sm:h-12 sm:w-12"
        priority={false}
      />
    </a>
  );
}

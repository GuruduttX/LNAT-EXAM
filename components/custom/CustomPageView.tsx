import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import FAQSection from "@/components/universities/FAQSection";
import CustomPageEnquiry from "@/components/custom/CustomPageEnquiry";
import { createBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { plain, rich } from "@/lib/pages/rich";
// Types only: this view also renders in the admin preview (a client page), so it must not pull in the database code.
import type { CustomPage, CustomPageLink, CustomPageSection } from "@/lib/customPages";

/*
  The one template every custom page (lib/customPages.ts) renders with, in the
  site's own look: navy and gold on warm white, the gold section labels of the
  about page, the shared FAQ section and the enquiry call-to-action. Navbar,
  footer and WhatsApp button come from the root layout. Images are any https
  URL, so they use a plain <img> rather than next/image (whose hosts are fixed).
  Works on the server (public page) and in the browser (admin preview).
*/

const H2 = "text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight text-[#0D1B3E]";
const BODY = "text-[15px] leading-[1.85] text-slate-600";
const HL = "text-[#C9A84C]";
const isOutside = (href: string) => /^(https?:|tel:|mailto:)/i.test(href);

const text = (s: string) => rich(s, { hl: HL });

function Img({ src, alt, className }: { src: string; alt: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={className} />;
}

function Anchor({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  if (isOutside(href) || href.startsWith("#")) {
    return (
      <a href={href} className={className} {...(/^https?:/i.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function Button({ link, variant }: { link: CustomPageLink; variant: "primary" | "secondary" | "light" }) {
  if (!link.label || !link.href) return null;
  const cls =
    variant === "primary"
      ? "bg-[#0D1B3E] text-white hover:bg-[#16295a] shadow-[0_12px_28px_rgba(13,27,62,0.22)]"
      : variant === "light"
        ? "bg-[#C9A84C] text-[#0D1B3E] hover:bg-[#d8b95e]"
        : "border border-[#C9A84C]/40 bg-white/80 text-[#0D1B3E] hover:border-[#C9A84C]";
  return (
    <Anchor href={link.href} className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-bold transition-colors ${cls}`}>
      {link.label}
      {variant !== "secondary" && <ArrowRight size={15} />}
    </Anchor>
  );
}

function SectionLabel({ text: label, centered = false }: { text: string; centered?: boolean }) {
  return (
    <div className={`mb-4 flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
      <div className="h-px w-8 bg-[#C9A84C]/40" />
      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9A84C]">{label}</span>
      <div className="h-px w-8 bg-[#C9A84C]/40" />
    </div>
  );
}

function SectionHead({ heading, intro, center = false }: { heading: string; intro?: string; center?: boolean }) {
  if (!heading && !intro) return null;
  return (
    <div className={`mb-8 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {heading && <h2 className={H2}>{text(heading)}</h2>}
      {intro && <p className={`mt-4 ${BODY}`}>{text(intro)}</p>}
    </div>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-5">
      {items.map((p, i) => (
        <p key={i} className={BODY}>
          {text(p)}
        </p>
      ))}
    </div>
  );
}

function Section({ s }: { s: CustomPageSection }): ReactNode {
  switch (s.type) {
    case "text":
      return (
        <div className="mx-auto max-w-3xl">
          <SectionHead heading={s.heading} />
          <Paragraphs items={s.paragraphs} />
        </div>
      );
    case "imageText":
      return (
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={s.imageSide === "left" ? "lg:order-2" : ""}>
            <SectionHead heading={s.heading} />
            <Paragraphs items={s.paragraphs} />
          </div>
          {s.image && (
            <div className={`overflow-hidden rounded-3xl border border-black/[0.07] shadow-sm ${s.imageSide === "left" ? "lg:order-1" : ""}`}>
              <Img src={s.image} alt={s.imageAlt || plain(s.heading)} className="aspect-[4/3] w-full object-cover" />
            </div>
          )}
        </div>
      );
    case "list":
      return (
        <div>
          <SectionHead heading={s.heading} intro={s.intro} />
          <ul className="grid gap-4 sm:grid-cols-2">
            {s.items.map((item, i) => (
              <li key={i} className="flex gap-3 rounded-2xl border border-black/[0.07] bg-white p-5 shadow-sm">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#C9A84C]" aria-hidden="true" />
                <span className="text-[14px] leading-relaxed text-slate-600">{text(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "cards":
      return (
        <div>
          <SectionHead heading={s.heading} intro={s.intro} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.cards.map((c, i) => {
              const body = (
                <>
                  {c.image && <Img src={c.image} alt={plain(c.title)} className="aspect-[16/10] w-full object-cover" />}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[17px] font-bold text-[#0D1B3E]">{plain(c.title)}</h3>
                    {c.text && <p className="mt-3 flex-1 text-[13px] leading-relaxed text-slate-500">{plain(c.text)}</p>}
                    {c.href && (
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#8B6914]">
                        Learn more <ArrowRight size={14} />
                      </span>
                    )}
                  </div>
                </>
              );
              const cls =
                "flex flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-sm transition-all hover:border-[#C9A84C]/40 hover:shadow-md";
              if (!c.href) return <div key={i} className={cls}>{body}</div>;
              return (
                <Anchor key={i} href={c.href} className={cls}>
                  {body}
                </Anchor>
              );
            })}
          </div>
        </div>
      );
    case "image":
      if (!s.image) return null;
      return (
        <figure className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-3xl border border-black/[0.07] shadow-sm">
            <Img src={s.image} alt={s.imageAlt || s.caption} className="aspect-[16/9] w-full object-cover" />
          </div>
          {s.caption && <figcaption className="mt-3 text-center text-[13px] text-slate-500">{text(s.caption)}</figcaption>}
        </figure>
      );
    case "table":
      return (
        <div>
          <SectionHead heading={s.heading} />
          <div className="overflow-x-auto rounded-2xl border border-black/[0.07] bg-white shadow-sm">
            <table className="w-full min-w-[560px] text-left text-[14px]">
              <thead>
                <tr className="bg-[#0D1B3E] text-white">
                  {s.columns.map((c, i) => (
                    <th key={i} scope="col" className="px-5 py-3.5 font-bold">
                      {plain(c)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {s.rows.map((r, i) => (
                  <tr key={i} className={i % 2 ? "bg-[#FDFBF7]" : "bg-white"}>
                    {r.map((cell, j) => (
                      <td key={j} className={`px-5 py-3.5 align-top ${j === 0 ? "font-semibold text-[#0D1B3E]" : "text-slate-600"}`}>
                        {text(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case "cta":
      return (
        <div className="relative overflow-hidden rounded-3xl border border-[#C9A84C]/15 bg-[#0D1B3E] px-6 py-12 text-center shadow-[0_16px_40px_rgba(13,27,62,0.18)] sm:px-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#C9A84C]/10" />
          <h2 className="relative text-[clamp(1.4rem,2.6vw,2rem)] font-extrabold leading-tight text-white">{rich(s.heading, { hl: HL })}</h2>
          {s.text && <p className="relative mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/70">{plain(s.text)}</p>}
          <div className="relative mt-7 flex justify-center">
            <Button link={s.button} variant="light" />
          </div>
        </div>
      );
  }
}

export default function CustomPageView({
  page,
  siteUrl,
  preview = false,
}: {
  /** The page with its {{tokens}} already filled (see prepareCustomPage). */
  page: CustomPage;
  /** The site's address, for JSON-LD. */
  siteUrl: string;
  /** Shown from the admin preview: marks a draft as not yet public. */
  preview?: boolean;
}) {
  const h = page.hero;
  const path = `/${page.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteUrl}${path}#webpage`,
        url: `${siteUrl}${path}`,
        name: plain(h.heading || page.title),
        description: plain(page.meta.description || h.subheading || page.title),
        ...(h.image ? { primaryImageOfPage: h.image } : {}),
        dateModified: page.updatedAt,
        isPartOf: { "@type": "WebSite", name: "LNAT Exam India", url: siteUrl },
      },
      createBreadcrumbSchema([
        { label: "Home", href: "/" },
        { label: plain(page.title), href: path },
      ]),
      ...(page.faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: page.faqs.map((f) => ({
                "@type": "Question",
                name: plain(f.q),
                acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="min-h-screen bg-white">
      {!preview && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      )}

      {preview && page.status !== "published" && (
        <div className="bg-[#0D1B3E] px-4 py-2.5 text-center text-[13px] font-semibold text-white">
          Draft preview: this page is not public yet. Publish it to show it at {path}
        </div>
      )}

      <section className="relative overflow-hidden border-b border-black/[0.07] bg-[#FDFBF7]">
        <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle,rgba(13,27,62,0.05)_1px,transparent_1px)] [background-size:26px_26px]" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-[#C9A84C]/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1280px] px-4 pb-14 pt-12 sm:px-6 md:pb-20 md:pt-16 lg:px-8">
          <nav aria-label="Breadcrumb" className={`mb-7 text-[12px] text-slate-500 ${h.image ? "" : "text-center"}`}>
            <Link href="/" className="transition-colors hover:text-[#8B6914]">
              Home
            </Link>
            <span className="mx-1.5 text-slate-300">/</span>
            <span className="font-semibold text-[#8B6914]">{plain(page.title)}</span>
          </nav>
          <div className={h.image ? "grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16" : "mx-auto max-w-3xl text-center"}>
            <div>
              {h.eyebrow && <SectionLabel text={plain(h.eyebrow)} centered={!h.image} />}
              <h1 className="mb-5 text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.12] tracking-tight text-[#0D1B3E]">
                {rich(h.heading || page.title, { hl: HL })}
              </h1>
              {h.subheading && <p className={`mb-8 ${BODY}`}>{text(h.subheading)}</p>}
              {(h.primaryButton.label || h.secondaryButton.label) && (
                <div className={`flex flex-wrap gap-3 ${h.image ? "" : "justify-center"}`}>
                  <Button link={h.primaryButton} variant="primary" />
                  <Button link={h.secondaryButton} variant="secondary" />
                </div>
              )}
            </div>
            {h.image && (
              <div className="overflow-hidden rounded-3xl border border-black/[0.07] bg-white shadow-[0_16px_40px_rgba(13,27,62,0.12)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={h.image} alt={h.imageAlt || plain(page.title)} className="aspect-[4/3] w-full object-cover" />
              </div>
            )}
          </div>
        </div>
      </section>

      {page.sections.map((s, i) => (
        <section key={i} className={`px-4 py-12 sm:px-6 md:py-16 lg:px-8 ${i % 2 === 0 ? "bg-white" : "border-y border-black/[0.07] bg-[#FDFBF7]"}`}>
          <div className="mx-auto max-w-[1280px]">
            <Section s={s} />
          </div>
        </section>
      ))}

      {page.faqs.length > 0 && (
        <FAQSection
          faqItems={page.faqs.map((f) => ({ question: plain(f.q), answer: plain(f.a) }))}
          eyebrow="FAQ"
          heading="Frequently asked"
          highlightedHeading="questions"
        />
      )}

      {page.showEnquiryForm && <CustomPageEnquiry />}
    </main>
  );
}

"use client";

import { m, Variants } from "framer-motion";
import {
  FiMail,
  FiInstagram,
  FiLinkedin,
  FiTwitter,
  FiFacebook,
  FiYoutube,
  FiGlobe,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { usePathname } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";
import { rich } from "@/lib/pages/rich";
import type { SiteChromeContent } from "./siteChrome.content";

// Copy: the CMS "site-chrome" page (utils/siteChrome.content.ts, `footer`),
// read in app/layout.tsx and passed in as the `content` prop.

/** Social icon keys the CMS can use (footer.socials[].icon). */
const SOCIAL_ICONS: Record<string, IconType> = {
  instagram: FiInstagram,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  facebook: FiFacebook,
  youtube: FiYoutube,
  email: FiMail,
};

const LINK_HOVER = "hover:text-[#9A7B4F] transition-colors duration-300";

/** A footer link: a site path navigates client-side (next/link), anything else ("#", https:, mailto:) is a plain anchor. */
function FooterLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Footer({
  content: f,
}: {
  content: SiteChromeContent["footer"];
}) {
  const pathName = usePathname();

  if(pathName.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#070B14] border-t border-white/5 pt-12 pb-6 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Main Footer Content */}
        <m.div
          className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Brand Section */}
          <m.div
            variants={itemVariants}
            className="md:col-span-5 lg:col-span-4"
          >
            <Link href="/" className="inline-block mb-4 focus:outline-none">
              <span className="text-xl font-serif text-[#FDFCFB] tracking-wide">
                {rich(f.brand, { hl: "text-[#9A7B4F] italic" })}
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-6">
              {f.about}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {f.socials.map((social, i) => {
                const Icon = SOCIAL_ICONS[social.icon] ?? FiGlobe;
                return (
                  <a
                    key={`${social.label}-${i}`}
                    href={social.href}
                    aria-label={social.label}
                    className="text-slate-500 hover:text-[#9A7B4F] transition-colors duration-300 focus:outline-none"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>
          </m.div>

          {/* Navigation Links */}
          <m.div
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-2 lg:col-start-6"
          >
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FDFCFB] mb-4">
              {f.navigation.heading}
            </h3>
            <ul className="space-y-2.5">
              {f.navigation.links.map((link, i) => (
                <li key={`${link.label}-${i}`}>
                  <FooterLink
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-[#9A7B4F] transition-colors duration-300"
                  >
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </m.div>

          {/* Institutions Links */}
          <m.div
            variants={itemVariants}
            className="md:col-span-3 lg:col-span-3"
          >
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FDFCFB] mb-4">
              {f.institutions.heading}
            </h3>
            <ul className="space-y-2.5">
              {f.institutions.links.map((link, i) => (
                <li key={`${link.label}-${i}`}>
                  <FooterLink
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-[#9A7B4F] transition-colors duration-300"
                  >
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </m.div>

          {/* Resources Links */}
          <m.div
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-2"
          >
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FDFCFB] mb-4">
              {f.resources.heading}
            </h3>
            <ul className="space-y-2.5">
              {f.resources.links.map((link, i) => (
                <li key={`${link.label}-${i}`}>
                  <FooterLink
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-[#9A7B4F] transition-colors duration-300"
                  >
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </m.div>
        </m.div>

        {/* Bottom Bar */}
        <m.div
          className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-xs text-slate-500 order-2 md:order-1 text-center flex flex-col md:block">
            <span>{rich(f.copyright, { link: LINK_HOVER })}</span>
            <span className="block md:inline">
              {" "}
              {rich(f.credit, { link: LINK_HOVER })}
            </span>
          </p>

          <div className="flex items-center gap-6 order-1 md:order-2 text-xs text-slate-500">
            {f.bottomLinks.map((link, i) => (
              <FooterLink
                key={`${link.label}-${i}`}
                href={link.href}
                className={LINK_HOVER}
              >
                {link.label}
              </FooterLink>
            ))}
          </div>
        </m.div>
      </div>
    </footer>
  );
}

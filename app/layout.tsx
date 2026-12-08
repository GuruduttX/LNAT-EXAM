import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/utils/Navbar";
import Footer from "@/utils/Footer";
import FloatingWhatsAppButton from "@/components/shared/FloatingWhatsAppButton";
import MotionProvider from "@/components/shared/MotionProvider";
import { SITE_CHROME_PAGE } from "@/utils/siteChrome.content";
import { getPageContent } from "@/lib/pages/getPageContent";


// The fonts are self-hosted from app/fonts (latin subset, the files Google Fonts
// serves): next/font/google fetched them from fonts.googleapis.com at build time,
// which failed on the build server.
const playfair = localFont({
  src: [{ path: "./fonts/playfair-display-400-900.woff2", weight: "400 900", style: "normal" }],
  variable: "--font-playfair",
  adjustFontFallback: "Times New Roman",
  // Only used for section headings below the fold; preloading it put a 38 KB
  // file in front of the hero image on every page.
  preload: false,
});

const lato = localFont({
  src: [
    { path: "./fonts/lato-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lato-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-lato",
  // Not preloaded: the homepage never renders Lato (its sections use Poppins),
  // so a preload there was 28 KB competing with the hero image. Other pages
  // still fetch it as soon as the stylesheet is parsed.
  preload: false,
});

// Navbar fonts. These used to be pulled in with a CSS `@import` from
// fonts.googleapis.com, which blocked rendering and chained two extra
// cross-origin requests. next/font self-hosts them and inlines the @font-face.
// (Poppins is only used on the homepage, so it lives in app/page.tsx.)
const cormorant = localFont({
  src: [{ path: "./fonts/cormorant-garamond-300-600.woff2", weight: "300 600", style: "normal" }],
  variable: "--font-cormorant",
  adjustFontFallback: "Times New Roman",
  preload: false,
});

const baskerville = localFont({
  src: [
    { path: "./fonts/libre-baskerville-400-700.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/libre-baskerville-400-700-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-baskerville",
  adjustFontFallback: "Times New Roman",
  preload: false,
});

export const metadata: Metadata = {
  title: "LNAT Exam India | Premium Preparation & Admissions Guide",
  description:
    "Comprehensive guide for Indian students taking the LNAT. Learn about top UK law universities, exam patterns, deadlines, and expert preparation strategies.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://lnatexamindia.com"),
};

// The site-wide blocks' copy (header menu, footer, WhatsApp button) is the CMS
// "site-chrome" page (utils/siteChrome.content.ts), read once here and handed to
// each block. A save there refreshes every page. The blocks render nothing on /admin.
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const chrome = await getPageContent(SITE_CHROME_PAGE);
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${lato.variable} ${cormorant.variable} ${baskerville.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip bg-[#fbfaf7] text-[#0e1b2a]">
        <MotionProvider>
          <Navbar
            nav={chrome.nav}
            universityMenu={chrome.universityMenu}
            content={chrome.header}
          />
          {children}
          <FloatingWhatsAppButton content={chrome.whatsappButton} />
          <Footer content={chrome.footer} />
        </MotionProvider>
      </body>
    </html>
  );
}

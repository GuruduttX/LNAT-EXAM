import type { PageDef } from "@/lib/pages/types";

/*
  Copy of the site-wide blocks shown on every public page (the header menu with
  its universities dropdown and mobile menu, the footer, the floating WhatsApp
  button), editable through the CMS (the /mcp connector's "page" type, id
  "site-chrome"). The components keep the layout, icons, animation and styling;
  every word a reader sees comes from here.

  app/layout.tsx reads this once per request and hands each slice to Navbar,
  Footer and FloatingWhatsAppButton (client components: they only get it
  through props). They render nothing on /admin pages.
*/

export const SITE_CHROME_DEFAULTS = {
  // Header menu, left to right (desktop) / top to bottom (mobile menu).
  // dropdown: true shows the universities dropdown (universityMenu) under that item.
  nav: [
    { label: "Home", href: "/", dropdown: false },
    { label: "Universities", href: "/universities", dropdown: true },
    { label: "Free Resources", href: "/free-resources", dropdown: false },
    { label: "FAQ", href: "/faq", dropdown: false },
    { label: "How to Apply", href: "/how-to-apply", dropdown: false },
    { label: "About", href: "/about", dropdown: false },
  ],
  // The dropdown under the nav item marked dropdown: true (desktop hover menu and the
  // expandable list in the mobile menu, which shows the labels without the rank).
  universityMenu: {
    heading: "LNAT Universities",
    ariaLabel: "Universities submenu",
    items: [
      { label: "University of Oxford", href: "/universities/university-of-oxford", rank: "World #1" },
      { label: "UCL", href: "/universities/ucl", rank: "World #9" },
      { label: "LSE", href: "/universities/lse", rank: "World #45" },
      { label: "King's College London", href: "/universities/kings", rank: "World #40" },
      { label: "Durham University", href: "/universities/durham", rank: "World #92" },
      { label: "University of Bristol", href: "/universities/bristol", rank: "World #54" },
    ],
    viewAllLabel: "View All Universities",
    viewAllHref: "/universities",
  },
  header: {
    logoSrc: "/images/LnatLogo.webp",
    logoAlt: "{{BRAND.name}}",
    logoAriaLabel: "{{BRAND.name}} — Home",
    navAriaLabel: "Main navigation",
    badge: "Updated 2027",
    // Opens the enquiry popup (desktop header button and the mobile menu's first button).
    ctaLabel: "Talk to Mentor",
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
    mobileMenuAriaLabel: "Mobile navigation menu",
    mobileNavAriaLabel: "Mobile navigation",
    mobileGuideLabel: "Download Free Guide",
    mobileGuideHref: "/resources",
    mobileTagline: "Trusted LNAT Guidance for India",
  },
  footer: {
    // ==India== is the gold italic word.
    brand: "LNAT Exam ==India==",
    about:
      "Premium LNAT admissions guidance for Indian students aspiring to study law at leading UK universities. Curated insights, rigorous preparation, and expert strategy.",
    // icon: instagram | linkedin | twitter | facebook | youtube | email (anything else shows a globe).
    socials: [
      { icon: "instagram", label: "Instagram", href: "#" },
      { icon: "linkedin", label: "LinkedIn", href: "#" },
      { icon: "twitter", label: "Twitter", href: "#" },
      { icon: "email", label: "Email", href: "{{BRAND.emailUrl}}" },
    ],
    navigation: {
      heading: "Navigation",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Universities", href: "/universities" },
        { label: "Free Resources", href: "/free-resources" },
        { label: "Blogs", href: "/blog" },
        { label: "FAQ", href: "/faq" },
        { label: "How to Apply", href: "/how-to-apply" },
      ],
    },
    institutions: {
      heading: "Institutions",
      links: [
        { label: "University of Oxford", href: "#" },
        { label: "UCL (University College London)", href: "#" },
        { label: "LSE (London School of Economics)", href: "#" },
        { label: "King’s College London", href: "#" },
      ],
    },
    resources: {
      heading: "Resources",
      links: [
        { label: "LNAT Preparation", href: "#" },
        { label: "Essay Writing Guide", href: "#" },
        { label: "Admissions Timeline", href: "#" },
        { label: "Study Resources", href: "#" },
      ],
    },
    copyright: "© {{currentYear}} {{BRAND.name}}. All rights reserved.",
    credit: "Built and maintained by [InventoApps](https://inventoapps.com/).",
    bottomLinks: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
  whatsappButton: {
    ariaLabel: "Chat with {{BRAND.name}} on WhatsApp",
    link: "{{BRAND.whatsappUrl}}",
    // Prefilled chat message, added to the link as ?text=... ("" opens an empty chat).
    message: "Hi, I want guidance for my LNAT and law admissions journey.",
    iconSrc: "/images/WhatsApp_icon.png.webp",
  },
};

export type SiteChromeContent = typeof SITE_CHROME_DEFAULTS;

export const SITE_CHROME_PAGE: PageDef<SiteChromeContent> = {
  id: "site-chrome",
  title: "Site-wide header, footer and WhatsApp button",
  group: "Site-wide",
  path: "/",
  scope: "layout",
  notes:
    "The blocks every public page shares (not shown on /admin). A save here changes the header, footer and WhatsApp button on EVERY " +
    "page at once. " +
    "nav: the header menu items in display order, each {label, href, dropdown}; the same list drives the desktop bar and the mobile " +
    "menu. To add a page to the menu (a new custom page, say) add {label, href: \"/its-path\", dropdown: false} where it should " +
    "appear; to remove one, delete its item; to reorder, reorder the list. Keep it short (about six items) so the desktop bar fits on " +
    "one line. dropdown: true shows the universities dropdown (universityMenu) under that item; keep it on one item only. " +
    "universityMenu: that dropdown: heading (small gold caption, desktop only), ariaLabel (screen-reader name), items (hand-picked " +
    "university links {label, href, rank}; rank is the small gold text on the right, desktop only; the mobile menu shows the labels), " +
    "viewAllLabel / viewAllHref (the link at the bottom). The items are NOT read from the university database: when a university " +
    "page is added, renamed or its slug changes (connector type `university`), update its item here (href \"/universities/<slug>\"). " +
    "header: logoSrc / logoAlt (logo image, a site path such as /images/... or an image-host URL), logoAriaLabel (screen-reader name " +
    "of the logo's home link), navAriaLabel (screen-reader name of the desktop menu), badge (the small \"Updated 2027\" pill, large " +
    "screens), ctaLabel (the dark \"Talk to Mentor\" button in the header and in the mobile menu; it opens the enquiry popup, whose " +
    "form copy lives in code, utils/EnquiryForm.tsx), openMenuLabel / closeMenuLabel (screen-reader labels of the mobile menu " +
    "buttons), mobileMenuAriaLabel / mobileNavAriaLabel (screen-reader names of the mobile menu), mobileGuideLabel / mobileGuideHref " +
    "(the outlined second button at the bottom of the mobile menu), mobileTagline (small grey caps line under it). " +
    "footer: brand (the footer wordmark; ==text== marks the gold italic part), about (paragraph under it), socials (icon row, each " +
    "{icon, label, href}; icon is one of instagram, linkedin, twitter, facebook, youtube, email, anything else shows a globe; label is " +
    "the screen-reader name), navigation / institutions / resources (the three link columns, each {heading, links: [{label, href}]}; " +
    "add, remove or reorder links inside a column's links list; keep all three columns so the footer grid stays intact), copyright, " +
    "credit (the \"Built and maintained by\" line), bottomLinks (the small links at the bottom right, [{label, href}]). " +
    "whatsappButton: the floating round WhatsApp button at the bottom right: ariaLabel (its screen-reader name), link (keep " +
    "{{BRAND.whatsappUrl}}), message (the chat's prefilled text; written plainly, the site encodes it into the link; \"\" for none), " +
    "iconSrc (the button's image). " +
    "Links: a site path such as \"/about\" (no trailing slash), a full https:// URL, mailto: or \"#\" (a placeholder that goes " +
    "nowhere). Every path must be a page that exists on this site: a link to a missing or hidden page is a broken link on every page, " +
    "so when a page is hidden or removed take it out of nav, universityMenu.items and the footer lists. Several footer links " +
    "(institutions, resources, socials except email, bottomLinks) are still \"#\" placeholders: replace them with real targets only " +
    "when those pages or profiles exist; never invent social profile URLs. " +
    "Markup: only footer.brand (==text==) and footer.copyright / footer.credit (**bold** and [anchor](url) links) take it; every other " +
    "field is plain text. Tokens: {{BRAND.name}}, {{BRAND.email}}, {{BRAND.emailUrl}}, {{BRAND.whatsappUrl}} and {{currentYear}} work " +
    "in every field; keep them rather than typing the value (the brand facts themselves are edited in 'site-settings'). " +
    "Not edited here: the site's default <title>/description (code, app/layout.tsx), the enquiry popup form (code), and the database " +
    "lists (universities → `university`, blog posts → `blog`, topic hubs → `topic`, free resources → `resource`, FAQ entries of /faq → " +
    "`faq`).",
  defaults: SITE_CHROME_DEFAULTS,
};

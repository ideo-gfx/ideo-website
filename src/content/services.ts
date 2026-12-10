import type { ServiceCategory } from "@/types/content";

/**
 * Services page content. Hero, intro and card copy come from the "Ideo Website
 * Rewamp" Google Doc (2026-12-09); the rest is from the Figma Services page (852:56893).
 * Item links point at the planned service detail routes; only Web Design
 * (/services/web-design) exists so far, the others 404 until their pages are
 * built. The navigation menus in Figma list different services (pending).
 */

const item = (title: string, slug: string) => ({ title, slug, href: `/services/${slug}` });

export const servicesHero = {
  // Desktop frame reads "EXPERIENCE."; the tablet and mobile frames read "EXPERIENCE.." (typo, not copied).
  // Copy from the "Ideo Website Rewamp" Google Doc (Services - Landing Page), 2026-12-09.
  titleLines: ["MAKE THEM", "FALL IN LOVE."],
  introLines: [
    "Great brands don’t settle for small talk.",
    "We blend art, strategy, and tech to craft experiences people genuinely connect with and leave an everlasting impression.",
  ],
  primaryAction: { label: "Start a Conversation", href: "/contact" },
  secondaryAction: { label: "Explore Services", href: "#what-we-do" },
  image: {
    desktop: { src: "/images/services/hero-desktop.png", width: 580, height: 560 },
    tablet: { src: "/images/services/hero-tablet.png", width: 688, height: 594 },
    alt: "A tablet showing a health dashboard with biological age and blood biomarker cards",
  },
  tagline: "ONE STUDIO. ONE STYLE. ALL CONNECTED.",
} as const;

export const marqueeItems = [
  "UI/UX DESIGN",
  "BRANDING STRATEGY",
  "DIGITAL MARKETING",
  "UX RESEARCH",
  "CONTENT MARKETING",
  "ANIMATION DESIGN",
  "SOCIAL MEDIA MANAGEMENT",
  "WEB DEVELOPMENT",
  "VISUAL IDENTITY",
  "RESPONSIVE DESIGN",
  "LOGO CREATION",
  "3D MODELING",
  "INTERFACE DESIGN",
  "VIDEO PRODUCTION",
  "MOTION DESIGN",
] as const;

export const servicesIntro = {
  eyebrow: "WHAT WE DO",
  titleLines: ["ONE CREATIVE PARTNER.", "EVERY STAGE COVERED."],
  description:
    "From the first hello to lifelong loyalty, we shape every touchpoint around how real people think, feel, and connect.",
} as const;

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "design",
    order: 1,
    title: "Design",
    description:
      "Good design isn’t just seen - it’s felt. We turn everyday interactions into thoughtful digital experiences that feel natural, intuitive, and worth coming back to.",
    image: {
      src: "/images/services/design.png",
      alt: "Laptop showing a jewellery brand website with a model wearing a diamond necklace",
      width: 684,
      height: 692,
    },
    imageWide: { src: "/images/services/design-wide.png", width: 640, height: 210 },
    items: [
      item("UI/UX design", "ui-ux-design"),
      // The Web Design detail page (Figma 529:17909, breadcrumb "SERVICES / DESIGN / WEB DESIGN").
      { title: "Websites", slug: "web-design", href: "/services/web-design" },
      item("Digital Products", "digital-products"),
      item("Motion Design", "motion-design"),
      item("3D Visuals", "3d-visuals"),
    ],
  },
  {
    slug: "build",
    order: 2,
    title: "Build",
    description:
      "Beautiful ideas deserve to work beautifully. We bring design and technology together to build digital spaces that adapt, perform, and grow with you.",
    image: {
      src: "/images/services/build.png",
      alt: "Fashion store screen showing a menswear and womenswear catalogue between clothing rails",
      width: 684,
      height: 692,
    },
    imageWide: { src: "/images/services/build-wide.png", width: 640, height: 210 },
    items: [
      item("Web Development", "web-development"),
      item("CMS Platforms", "cms-platforms"),
      item("E-Commerce", "e-commerce"),
      item("Responsive Development", "responsive-development"),
    ],
  },
  {
    slug: "branding",
    order: 3,
    title: "Branding",
    description:
      "People remember how a brand makes them feel. We uncover what makes you distinct and give your brand a personality people recognize, relate to, and trust.",
    image: {
      src: "/images/services/branding.png",
      alt: "Bridal fashion website on a laptop with a model in a red embroidered lehenga",
      width: 680,
      height: 692,
    },
    imageWide: { src: "/images/services/branding-wide.png", width: 640, height: 210 },
    items: [
      item("Brand Strategy", "brand-strategy"),
      item("Visual Identity", "visual-identity"),
      item("Logo Creation", "logo-creation"),
      item("Brand Guidelines", "brand-guidelines"),
    ],
  },
  {
    slug: "marketing",
    order: 4,
    title: "Marketing",
    description:
      "Don’t just reach people-give them a reason to stay. We turn stories into real conversations and lasting connections between brands and people.",
    image: {
      src: "/images/services/marketing.png",
      alt: "Waste management website on a monitor with a green low-poly city illustration",
      width: 680,
      height: 692,
    },
    imageWide: { src: "/images/services/marketing-wide.png", width: 640, height: 210 },
    items: [
      item("Digital Campaigns", "digital-campaigns"),
      item("Social Media", "social-media"),
      item("Content Marketing", "content-marketing"),
      item("Video Production", "video-production"),
    ],
  },
];

export const ctaBanner = {
  title: "Have an Idea in Mind?",
  // Figma uses different copy per breakpoint: desktop (1920) vs tablet and mobile.
  description: {
    desktop: "Let’s understand what you’re building and explore how thoughtful design can help move it forward.",
    compact: "Tell us what you need. We reply within one working day.",
  },
  primaryAction: { label: "Let’s talk", href: "/contact" },
  secondaryAction: { label: "Mail to Us" },
} as const;

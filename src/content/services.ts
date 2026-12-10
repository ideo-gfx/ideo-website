import type { ServiceCategory } from "@/types/content";

/**
 * Services page content, copied from the Figma Services page (852:56893).
 * Every item opens its category page (/services/design, build, branding,
 * marketing); see categoryDefinitions below. The navigation menus in Figma
 * list different services (pending).
 */

const item = (title: string, slug: string) => ({ title, slug, href: `/services/${slug}` });

export const servicesHero = {
  // Desktop frame reads "EXPERIENCE."; the tablet and mobile frames read "EXPERIENCE.." (typo, not copied).
  titleLines: ["FROM", "IDEA TO", "EXPERIENCE."],
  introLines: [
    "UI/UX, website and app design from our Kochi team,",
    "bringing clarity to every stage of your product.",
  ],
  primaryAction: { label: "Start a Project", href: "/contact" },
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
  description: "From a first idea to an improved product, we design experiences that are clear and intuitive.",
} as const;

const categoryDefinitions: ServiceCategory[] = [
  {
    slug: "design",
    order: 1,
    title: "Design",
    description: "User-centred interfaces for websites and apps, planned, prototyped, and designed for clarity.",
    image: {
      src: "/images/services/design.png",
      alt: "Laptop showing a jewellery brand website with a model wearing a diamond necklace",
      width: 684,
      height: 692,
    },
    imageWide: { src: "/images/services/design-wide.png", width: 640, height: 210 },
    items: [
      item("UI/UX design", "ui-ux-design"),
      item("Websites", "web-design"),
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
      "Beautiful ideas deserve a powerful build. We create responsive websites and digital platforms that are made to grow with you.",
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
    description: "A consistent visual language for your brand, from identity to reusable interface components.",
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
      "Content with a purpose, not just a presence. We bring your story to life across campaigns, social channels and film.",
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

/*
 * There are only four service pages (Design, Build, Branding, Marketing), so
 * every sub-service row and menu item opens its category page.
 */
export const serviceCategories: ServiceCategory[] = categoryDefinitions.map((category) => ({
  ...category,
  items: category.items.map((entry) => ({ ...entry, href: `/services/${category.slug}` })),
}));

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

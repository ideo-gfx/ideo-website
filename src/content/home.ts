/*
 * Home page copy and data, ported from the ideo-gfx/ideo-website repo
 * (React + Vite build of Figma "home page" 529:17723). Items marked
 * PLACEHOLDER were not in the Figma design, or were duplicated placeholders
 * there, and need real content.
 */

const img = (file: string) => `/images/home/${file}`;

export type ClientLogo = { name: string; src?: string; inset?: string; gpay?: boolean };

/** "Trusted by" strip. As drawn in Figma these are payment brands, not clients (PLACEHOLDER). */
export const clientLogos: ClientLogo[] = [
  { name: "Sofort", src: img("logo-sofort.svg") },
  { name: "Apple Pay", src: img("logo-applepay.svg") },
  { name: "Mastercard", src: img("logo-mastercard.svg"), inset: "20.96% 18.51% 23.21% 17.24%" },
  { name: "Visa", src: img("logo-visa.svg") },
  { name: "Amazon", src: img("logo-amazon.svg"), inset: "37.5% 12.07% 26.6% 9.77%" },
  { name: "Affirm", src: img("logo-affirm.svg"), inset: "25% 13.79% 31.77% 11.49%" },
  { name: "Paysafe", src: img("logo-paysafe.svg"), inset: "31.21% 13.79% 23.59% 11.49%" },
  { name: "Klarna", src: img("logo-klarna.svg") },
  { name: "Google Pay", gpay: true },
  { name: "Stripe", src: img("logo-stripe.svg") },
  { name: "Elo", src: img("logo-elo.svg"), inset: "30.7% 13.79% 29.46% 11.49%" },
  { name: "Payoneer", src: img("logo-payoneer.svg"), inset: "30.64% 13.79% 31.13% 11.49%" },
];

export const homeMarqueeItems = [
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

export type HomeServiceCategory = {
  id: string;
  label: string;
  services: { name: string; description: string }[];
};

/*
 * Service names match the Services page (src/content/services.ts) one for one.
 * Descriptions reuse the service page copy (Ideo Website Rewamp doc) where it
 * exists; the rest are DRAFT in the same voice, pending approval.
 */
export const homeServiceCategories: HomeServiceCategory[] = [
  {
    id: "design",
    label: "DESIGN",
    services: [
      {
        name: "UI/UX Design",
        description:
          "Shaping expressive layouts and tactile moments that feel good to use, from first sketch to final screen.",
      },
      {
        name: "Websites",
        description:
          "Thoughtful websites, designed around your audience and made to turn visits into meaningful action.",
      },
      {
        name: "Digital Products",
        description:
          "Apps and platforms planned, prototyped and tested early so friction fades before development starts.",
      },
      {
        name: "Motion Design",
        description:
          "Purposeful movement that guides attention and gives your interface a clear, memorable personality.",
      },
      {
        name: "3D Visuals",
        description: "Rich 3D renders and scenes that give your product and story depth across web, social and print.",
      },
    ],
  },
  {
    id: "build",
    label: "BUILD",
    services: [
      {
        name: "Web Development",
        description: "Building clean, reliable websites and web apps shaped around real user needs.",
      },
      {
        name: "CMS Platforms",
        description: "Giving your team flexible, intuitive tools to manage and grow content easily.",
      },
      {
        name: "E-Commerce",
        description: "Creating smooth buying journeys that feel natural from first browse to checkout.",
      },
      {
        name: "Responsive Development",
        description: "Tuning speed, structure and adaptability across every device and screen size.",
      },
    ],
  },
  {
    id: "branding",
    label: "BRANDING",
    services: [
      {
        name: "Brand Strategy",
        description: "Clarifying your story, audience fit, and what sets your brand apart in a crowded room.",
      },
      {
        name: "Visual Identity",
        description: "Shaping cohesive color palettes, typography, and graphic language that feel distinctly yours.",
      },
      {
        name: "Logo Creation",
        description: "Crafting simple, memorable marks built to carry meaning across every touchpoint.",
      },
      {
        name: "Brand Guidelines",
        description: "Giving your team clear rules and examples so your brand stays consistent as it grows.",
      },
    ],
  },
  {
    id: "marketing",
    label: "MARKETING",
    services: [
      {
        name: "Digital Campaigns",
        description: "Designing focused campaigns and experiences that spark genuine curiosity and participation.",
      },
      {
        name: "Social Media",
        description: "Showing up consistently with a human voice that invites real dialogue, not one-way broadcasts.",
      },
      {
        name: "Content Marketing",
        description: "Shaping stories, visuals, and messages that resonate with how real people think and feel.",
      },
      {
        name: "Video Production",
        description: "Short films and edits that bring your story to life across campaigns and social channels.",
      },
    ],
  },
];

export type HomeProject = {
  title: string;
  tags: string;
  img: string;
  /** Width in the 1438px-wide Figma grid. */
  w: number;
  ratio: string;
  col: "left" | "right";
  bg?: string;
  fit?: "contain";
  inset?: boolean;
};

/** Label of the cursor that follows the pointer over a Selected Work card (user, 2026-12-09: "View"). */
export const workCursorLabel = "View";

export const homeProjects: HomeProject[] = [
  {
    title: "SMITH & CRAFT",
    tags: "WEB DESIGN · UI/UX · INTERIORS",
    img: img("work-smithcraft.png"),
    w: 832,
    ratio: "832 / 576",
    col: "left",
  },
  {
    title: "TRIPFINITY",
    tags: "WEB DESIGN · UI/UX · TRIP BOOKING",
    img: img("work-tripfinity.png"),
    w: 491,
    ratio: "491 / 508",
    col: "right",
    bg: "#f5f5f5",
    fit: "contain",
  },
  {
    title: "DEFAB",
    tags: "WEB DESIGN · UI/UX · ECOMMERCE",
    img: img("work-defab.png"),
    w: 491,
    ratio: "491 / 508",
    col: "left",
    bg: "#f5f5f5",
  },
  {
    title: "TGSCO",
    tags: "WEB DESIGN · UI/UX · ECOMMERCE",
    img: img("work-tgsco.png"),
    w: 650,
    ratio: "650 / 508",
    col: "right",
  },
  {
    title: "GOLDEN CREST",
    tags: "WEB DESIGN · UI/UX · HOTEL BOOKING",
    img: img("work-goldencrest.png"),
    w: 650,
    ratio: "650 / 508",
    col: "left",
    bg: "#dabe83",
    inset: true,
  },
  {
    title: "WEARTUAL REALITY",
    tags: "WEB DESIGN · UI/UX · INTERACTIVE KIOSK",
    img: img("work-weartual.png"),
    w: 400,
    ratio: "400 / 440",
    col: "right",
    bg: "#262626",
  },
  {
    title: "CASATALE",
    tags: "WEB DESIGN · UI/UX · CMS PLATFORM",
    img: img("work-casatale.png"),
    w: 837,
    ratio: "837 / 440",
    col: "left",
    bg: "#dabe83",
  },
];

export type Testimonial = { id: number; review: string; name: string; initial: string; date: string };

/* PLACEHOLDER: the Figma design repeats one review five times. */
const review =
  "We are extremely satisfied with the collaboration with Joel. He developed both the website and a complete catering platform for us, The Sandwich Bar. From the very...";
export const testimonials: Testimonial[] = Array.from({ length: 5 }, (_, i) => ({
  id: i,
  review,
  name: "Julia Alting Siberg",
  initial: "J",
  date: "a month ago",
}));

export const processSteps = [
  {
    title: "Discovery & Research",
    text: "We understand your goals, users, product context, and project requirements.",
    rotate: -3,
    offset: 18,
  },
  {
    title: "Define & Structure",
    text: "We organise content and features, map user journeys, and establish the experience direction.",
    rotate: -3,
    offset: 9,
  },
  {
    title: "Wireframe & Prototype",
    text: "We plan screen layouts and build interactive flows to explore how the product will work.",
    rotate: -3,
    offset: 0,
  },
  {
    title: "Visual Design",
    text: "We develop the interface using a consistent visual language and responsive design principles.",
    rotate: -3,
    offset: 9,
  },
  {
    title: "Review, Refine & Handoff",
    text: "We gather feedback, refine the design, and prepare assets and specifications for the development team.",
    rotate: -3,
    offset: 18,
  },
] as const;

export type PricingPlan = {
  label: string;
  price: string;
  tone: string;
  features: string[];
  meter?: number;
  note?: string;
};

export const pricingPlans: PricingPlan[] = [
  {
    label: "Starter",
    price: "$2,000",
    tone: "var(--home-pink-100)",
    features: ["1 request at a time", "3-day delivery", "Unlimited revisions", "Brand and content"],
  },
  {
    label: "Most chosen · Studio",
    price: "$3,500",
    tone: "var(--home-pink-200)",
    features: ["2 requests at a time", "Motion and 3D", "Web design", "Priority queue"],
    meter: 42,
    note: "Add a one-off project from $10,000",
  },
];

/* One profile card next to the careers card (user asked 2026-12-08 to drop the
   duplicate second profile). */
export const team: { name: string; role: string; img: string; position?: string }[] = [
  { name: "GURUPRAKASH", role: "Founder · Design lead", img: img("team-1.png") },
];

export const homeAssets = {
  gpayPay: img("logo-gpay-pay.svg"),
  gpayG: img("logo-gpay-g.svg"),
  hero: img("hero.png"),
  plus: img("icon-plus.svg"),
  moveRight: img("icon-move-right.svg"),
  services: img("services.png"),
  feature: img("feature.png"),
  showreel: img("showreel.png"),
  stars: img("five-stars.svg"),
  google: img("google.svg"),
  arrowLeft: img("arrow-left.svg"),
  arrowRight: img("arrow-right.svg"),
};

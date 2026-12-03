import type { ImageAsset } from "@/types/content";

/**
 * About us page content, copied from the 1920 frame on the Figma Dev Hand-off
 * page (993:27900). The 375 / 466 / 768 / 951 frames carry older copy in some
 * sections; the 1920 copy is used at every width (see docs/about-page-audit.md).
 */

const smithCraft: ImageAsset = {
  src: "/images/about/smith-craft-laptop.png",
  alt: "Laptop showing the Smith & Craft jewellery website with a model wearing a diamond necklace",
  width: 1121,
  height: 1403,
};

const digitalCraft: ImageAsset = {
  src: "/images/about/digital-craft-tablet.jpg",
  alt: "Hand holding a tablet with a health dashboard showing biological age and blood biomarker cards",
  width: 736,
  height: 920,
};

export const aboutHero = {
  /** Desktop breaks after "PEOPLE,"; smaller widths wrap naturally. */
  titleLines: ["DESIGNING WITH PEOPLE,", "PURPOSE, AND POSSIBILITY."],
  tagline: "UI/UX Design • Web & App Experiences",
  intro:
    "IDEO Graphics is a digital design team focused on creating user-centred experiences. We bring together strategic thinking, creativity, and design expertise to help businesses shape products and brands that connect with people.",
  images: [smithCraft, digitalCraft],
  signature: "STRATEGIC DESIGN × DIGITAL INNOVATION × DYNAMIC VISUALS",
  scrollCue: { label: "SCROLL TO MEET THE STUDIO ↓", href: "#about-the-studio" },
} as const;

/**
 * "Trusted by" logos (Clients component 531:42485). Figma uses payment-brand
 * placeholders; they must be replaced with real client logos before launch.
 */
export const clientLogos = {
  title: "Good company. Great collaborations.",
  label: "TRUSTED BY",
  logos: [
    { name: "Sofort", src: "/images/about/clients/sofort.svg" },
    { name: "Apple Pay", src: "/images/about/clients/apple-pay.svg" },
    { name: "Mastercard", src: "/images/about/clients/mastercard.svg" },
    { name: "Visa", src: "/images/about/clients/visa.svg" },
    { name: "Amazon", src: "/images/about/clients/amazon.svg" },
    { name: "Affirm", src: "/images/about/clients/affirm.svg" },
    { name: "Paysafe", src: "/images/about/clients/paysafe.svg" },
    { name: "Klarna", src: "/images/about/clients/klarna.svg" },
    { name: "Google Pay", src: "/images/about/clients/google-pay.svg" },
    { name: "Stripe", src: "/images/about/clients/stripe.svg" },
    { name: "Elo", src: "/images/about/clients/elo.svg" },
    { name: "Payoneer", src: "/images/about/clients/payoneer.svg" },
  ],
} as const;

export const aboutStudio = {
  title: "ONE CREATIVE PARTNER. A CLEARER DIGITAL EXPERIENCE.",
  description:
    "Great digital products combine strategy, design, and usability. At IDEO Graphics, we collaborate to understand your goals, audience, and challenges. We create clear, engaging digital experiences from these insights.",
  principles: [
    { title: "User-focused", description: "Decisions guided by audience needs and behaviour." },
    { title: "Collaborative", description: "A process shaped around open communication and shared goals." },
    { title: "Purpose-led", description: "Design choices made to improve clarity and usability." },
  ],
} as const;

export type AchievementIcon = "award" | "handshake" | "lightbulb";

export const achievements = {
  title: "Thoughtful Design. Built Around Real User Needs.",
  /** Shown on the back of every card on hover (desktop). Figma uses one text for all three. */
  backText:
    "We build lasting relationships by delivering creative, user-focused solutions that exceed expectations, meet business goals, and drive long-term client success.",
  items: [
    { icon: "award", value: "10", label: "Years of creative experience" },
    { icon: "handshake", value: "25+", label: "Happy clients across industries" },
    { icon: "lightbulb", value: "01", label: "Connected creative studio" },
  ] satisfies { icon: AchievementIcon; value: string; label: string }[],
} as const;

export const journey = {
  titleLines: ["ALWAYS LEARNING.", "ALWAYS REFINING."],
  description:
    "Every project starts with understanding. We combine research, design thinking, and close collaboration to create experiences that make sense for the people who use them.",
  stages: [
    {
      label: "UNDERSTAND",
      title: "Learn the context.",
      description: "We learn about your business, audience, goals, and product requirements.",
    },
    {
      label: "EXPLORE & DESIGN",
      title: "Map, shape, prototype.",
      description: "We map user journeys, create wireframes, visual interfaces, and interactive prototypes.",
    },
    {
      label: "REFINE",
      title: "Improve with insight.",
      description: "We use feedback and usability insights to improve the experience.",
    },
  ],
} as const;

export const selectedWork = {
  titleLines: ["DESIGN WORK", "WITH PURPOSE."],
  description:
    "Explore a selection of digital design work, product interfaces, and brand experiences shaped by different goals and user needs.",
  // Both 1920 cards read "SMITH & CRAFT" (placeholder); the smaller frames use DEFAB and GOLDEN CREST.
  projects: [
    { title: "SMITH & CRAFT", tags: "WEB DESIGN · UI/UX · INTERIORS", href: "/work", image: smithCraft },
    { title: "SMITH & CRAFT", tags: "WEB DESIGN · UI/UX · INTERIORS", href: "/work", image: digitalCraft },
  ],
} as const;

export type TeamMember = {
  name: string;
  role: string;
  image: ImageAsset;
  /** CSS object-position, from the Figma crop. */
  focus: string;
};

export const team = {
  titleLines: ["YOU TALK TO THE PEOPLE", "WHO MAKE IT."],
  descriptionLines: [
    "We combine design, analysis, and creativity to turn business",
    "goals and user needs into meaningful digital solutions.",
  ],
  // Both portraits are labelled GURUPRAKASH in Figma (placeholder).
  members: [
    {
      name: "GURUPRAKASH",
      role: "Founder · Design lead",
      image: {
        src: "/images/about/team-member-1.png",
        alt: "Portrait of GURUPRAKASH, founder and design lead",
        width: 1007,
        height: 1562,
      },
      focus: "50% 50%",
    },
    {
      name: "GURUPRAKASH",
      role: "Founder · Design lead",
      image: {
        src: "/images/about/team-member-2.jpg",
        alt: "Portrait of GURUPRAKASH, founder and design lead",
        width: 736,
        height: 981,
      },
      focus: "50% 18%",
    },
  ] satisfies TeamMember[],
  careers: {
    eyebrow: "/ / HIRING",
    title: "EXPLORE CAREERS",
    description:
      "Love building as much as coming up with ideas? We're growing and looking for makers who can do both. Send us your work, not a cover letter.",
    action: { label: "Mail to us" },
  },
} as const;

import type { RelatedService, ServiceDetail } from "@/types/content";

/*
 * The four service pages: Design, Build, Branding, Marketing. One template,
 * one entry each (there are no sub-service pages). The route is
 * /services/[slug].
 *
 * Layout: Figma Web Design frames 529:17909 (1920), 529:19267 (951),
 * 529:18910 (768), 529:19148 (466) and 529:19029 (375).
 * Copy: Google Doc "Ideo Website Rewamp", "Individual service detail pages".
 *
 * Placeholders (not in the doc, confirm before launch):
 *  - hero tagline (kept from the Figma frame),
 *  - every image: Design uses the Web Design mock-ups, the other three use
 *    the Services-page card art and the related-card mock-ups,
 *  - the Design featured-project caption (Smith & Craft); the other three
 *    pages have no project caption.
 */

const img = (src: string, width: number, height: number, alt: string) => ({ src, width, height, alt });

const TAGLINE = "STRATEGY. EXPERIENCE. DESIGN. ALL CONNECTED.";
const startConversation = { label: "Start a Conversation", href: "/contact" };

const related: Record<string, RelatedService> = {
  design: {
    title: "DESIGN",
    description:
      "Good design isn’t just seen, it’s felt. We shape calm, intuitive interfaces people naturally return to.",
    linkLabel: "Explore design",
    href: "/services/design",
    image: img("/images/services/web-design/hero.webp", 736, 981, "Laptop balanced on a dark rock peak"),
  },
  build: {
    title: "BUILD",
    description:
      "Beautiful ideas deserve to work beautifully. We bring design and technology together to build digital spaces that adapt, perform, and grow with you.",
    linkLabel: "Explore build",
    href: "/services/build",
    image: img(
      "/images/services/web-design/related-build.webp",
      1400,
      1051,
      "Fashion store website between clothing rails",
    ),
  },
  branding: {
    title: "BRANDING",
    description:
      "People remember how a brand makes them feel. We uncover what makes you distinct and give your brand a personality people recognize, relate to, and trust.",
    linkLabel: "Explore branding",
    href: "/services/branding",
    image: img(
      "/images/services/web-design/related-branding.webp",
      1400,
      1448,
      "Bridal fashion website on a laptop with a model in a red lehenga",
    ),
  },
  marketing: {
    title: "MARKETING",
    description:
      "Don’t just reach people, give them a reason to stay. We turn stories into real conversations and lasting connections between brands and people.",
    linkLabel: "Explore marketing",
    href: "/services/marketing",
    image: img(
      "/images/services/web-design/related-marketing.webp",
      1230,
      1278,
      "Waste management website on a laptop with a green low-poly city",
    ),
  },
};

const othersFor = (slug: string) =>
  Object.entries(related)
    .filter(([key]) => key !== slug)
    .map(([, value]) => value);

const relatedBlock = (slug: string): ServiceDetail["related"] => ({
  eyebrow: "03 / OTHER OFFERINGS",
  titleLines: ["MORE WAYS", "WE CAN HELP."],
  description: "One thoughtful partner across every stage of your brand",
  services: othersFor(slug),
});

const step = (title: string, description: string, outcome: string) => ({
  title,
  description,
  outcome: `OUTCOME / ${outcome}`,
});

const design: ServiceDetail = {
  slug: "design",
  breadcrumb: [{ label: "SERVICES", href: "/services" }, { label: "DESIGN" }],
  meta: {
    title: "UI/UX Design Services, Kochi",
    description:
      "Calm, intuitive interfaces people naturally return to. UI/UX design from IDEO Graphics in Kochi: research, information architecture, interface design and prototyping.",
  },
  hero: {
    titleLines: ["GOOD DESIGN ISN’T", "JUST SEEN.", "IT’S FELT."],
    introLines: [
      "People forget screens, not how they felt. We craft calm,",
      "intuitive interfaces people naturally return to.",
    ],
    primaryAction: startConversation,
    image: {
      desktop: { src: "/images/services/web-design/hero.webp", width: 736, height: 981 },
      tablet: { src: "/images/services/web-design/hero.webp", width: 736, height: 981 },
      alt: "Laptop balanced on a dark rock peak, its screen reading “Creating bold brands with purpose”",
    },
    tagline: TAGLINE,
  },
  overview: {
    eyebrow: "01 / SERVICE DETAIL",
    titleLines: ["WHY THOUGHTFUL", "UI/UX MATTERS."],
    paragraphs: [
      "Great products start with real empathy. When a screen feels effortless, people move with quiet confidence.",
      "We bring clarity to complexity through research and human flow, shaping digital spaces that feel alive, not mechanical.",
    ],
    scope: [
      {
        title: "User Research & Discovery",
        description: "Understanding real habits, hesitations, and what people truly need.",
      },
      {
        title: "Information Architecture",
        description: "Giving content a clear, natural rhythm so nothing feels lost.",
      },
      {
        title: "Interface & Interaction Design",
        description: "Shaping expressive layouts and tactile moments that feel good to use.",
      },
      {
        title: "Prototyping & Usability",
        description: "Testing flows early so friction fades before development starts.",
      },
    ],
    project: {
      image: img(
        "/images/services/web-design/smith-and-craft.webp",
        1121,
        1403,
        "Jewellery website on a laptop: “A Legacy of Five Generations, Crafted into Every Masterpiece” beside a model wearing a diamond necklace",
      ),
      caption: "SMITH & CRAFT / WEB DESIGN · UI/UX",
    },
  },
  process: {
    eyebrow: "02 / OUR PROCESS",
    titleLines: ["FROM FIRST CONVERSATION", "TO FINAL DESIGN."],
    steps: [
      step(
        "ALIGN",
        "We sit with your story, listen to how your audience feels, and uncover what makes this partnership worth building.",
        "SHARED PURPOSE",
      ),
      step(
        "EXPLORE",
        "We shape paths that feel natural to walk, turning scattered ideas into a clear, thoughtful rhythm people can follow effortlessly.",
        "INTENTIONAL FLOW",
      ),
      step(
        "DESIGN",
        "We bring warmth, character, and tactile detail to every screen, crafting interfaces people don’t just use, but genuinely feel.",
        "SOULFUL EXPERIENCE",
      ),
      step(
        "REFINE & HAND OVER",
        "We polish every quiet detail through honest feedback and hand over clean, cohesive work ready to come alive in build.",
        "READY TO DEVELOP",
      ),
    ],
  },
  related: relatedBlock("design"),
};

const build: ServiceDetail = {
  slug: "build",
  breadcrumb: [{ label: "SERVICES", href: "/services" }, { label: "BUILD" }],
  meta: {
    title: "Web Development Services, Kochi",
    description:
      "Design and technology built to work beautifully. Web development, CMS, e-commerce and performance from IDEO Graphics in Kochi.",
  },
  hero: {
    titleLines: ["BEAUTIFUL IDEAS DESERVE", "TO WORK BEAUTIFULLY."],
    introLines: [
      "Chemistry needs a steady foundation. We bring design and technology",
      "together to build digital spaces that adapt, perform, and grow with you.",
    ],
    primaryAction: startConversation,
    image: {
      desktop: { src: "/images/services/build.png", width: 684, height: 692 },
      tablet: { src: "/images/services/build.png", width: 684, height: 692 },
      alt: "Build service illustration",
    },
    tagline: TAGLINE,
  },
  overview: {
    eyebrow: "01 / SERVICE DETAIL",
    titleLines: ["WHY THOUGHTFUL", "BUILD MATTERS."],
    paragraphs: [
      "A strong experience feels seamless behind the scenes. When speed, stability, and care come together, people stay without second-guessing.",
      "We pair thoughtful craft with resilient engineering, turning design into living platforms that hold up under real-world use.",
    ],
    scope: [
      {
        title: "Web & Platform Development",
        description: "Building clean, reliable websites and web apps shaped around real user needs.",
      },
      {
        title: "CMS & Custom Solutions",
        description: "Giving your team flexible, intuitive tools to manage and grow content easily.",
      },
      {
        title: "E-Commerce & Commerce Flows",
        description: "Creating smooth buying journeys that feel natural from first browse to checkout.",
      },
      {
        title: "Performance & Responsiveness",
        description: "Tuning speed, structure, and adaptability across every device and screen size.",
      },
    ],
    project: {
      image: img(
        "/images/services/web-design/related-build.webp",
        1400,
        1051,
        "Fashion store website between clothing rails",
      ),
    },
  },
  process: {
    eyebrow: "02 / OUR PROCESS",
    titleLines: ["FROM FIRST CONVERSATION", "TO FINAL BUILD."],
    steps: [
      step(
        "ALIGN",
        "We sit with your goals, technical needs, and audience expectations to define what a successful build looks like.",
        "SHARED PURPOSE",
      ),
      step(
        "EXPLORE",
        "We map architecture, integrations, and user flows to establish a clear, dependable technical foundation.",
        "INTENTIONAL FLOW",
      ),
      step(
        "BUILD",
        "We write clean, thoughtful code and bring interfaces to life with responsive layouts and working interactions.",
        "LIVING PRODUCT",
      ),
      step(
        "REFINE & HAND OVER",
        "We test thoroughly, polish every detail from feedback, and launch cleanly with organized handoff support.",
        "READY TO GROW",
      ),
    ],
  },
  related: relatedBlock("build"),
};

const branding: ServiceDetail = {
  slug: "branding",
  breadcrumb: [{ label: "SERVICES", href: "/services" }, { label: "BRANDING" }],
  meta: {
    title: "Branding Services, Kochi",
    description:
      "Brand strategy, visual identity, logo design and brand guidelines from IDEO Graphics in Kochi, for brands people recognize and trust.",
  },
  hero: {
    titleLines: ["PEOPLE REMEMBER HOW A", "BRAND MAKES THEM FEEL."],
    introLines: [
      "Great brands feel like a person you already know and trust. We uncover",
      "what makes you distinct and shape an identity people recognize and connect with.",
    ],
    primaryAction: startConversation,
    image: {
      desktop: { src: "/images/services/branding.png", width: 684, height: 692 },
      tablet: { src: "/images/services/branding.png", width: 684, height: 692 },
      alt: "Branding service illustration",
    },
    tagline: TAGLINE,
  },
  overview: {
    eyebrow: "01 / SERVICE DETAIL",
    titleLines: ["WHY THOUGHTFUL", "BRANDING MATTERS."],
    paragraphs: [
      "Logos and colors only work when there is real truth underneath. Authentic branding helps people feel why your work matters before a word is sold.",
      "We bring clarity to your story, voice, and visual expression, creating a cohesive identity that feels honest and unmistakable.",
    ],
    scope: [
      {
        title: "Brand Strategy & Positioning",
        description: "Clarifying your story, audience fit, and what sets your brand apart in a crowded room.",
      },
      {
        title: "Visual Identity Systems",
        description: "Shaping cohesive color palettes, typography, and graphic language that feel distinctly yours.",
      },
      {
        title: "Logo & Mark Design",
        description: "Crafting simple, memorable marks built to carry meaning across every touchpoint.",
      },
      {
        title: "Brand Guidelines",
        description: "Giving your team clear rules and examples so your brand stays consistent as it grows.",
      },
    ],
    project: {
      image: img(
        "/images/services/web-design/related-branding.webp",
        1400,
        1448,
        "Bridal fashion website on a laptop with a model in a red lehenga",
      ),
    },
  },
  process: {
    eyebrow: "02 / OUR PROCESS",
    titleLines: ["FROM FIRST CONVERSATION", "TO FINAL BRAND."],
    steps: [
      step(
        "ALIGN",
        "We listen to your story, values, and audience to uncover what makes your brand worth caring about.",
        "SHARED PURPOSE",
      ),
      step(
        "EXPLORE",
        "We research your space, voice, and possibilities to chart a clear strategic and creative direction.",
        "INTENTIONAL FLOW",
      ),
      step(
        "DESIGN",
        "We craft visual identities, typography, and signature marks that give your brand warmth and unmistakable character.",
        "SOULFUL IDENTITY",
      ),
      step(
        "REFINE & HAND OVER",
        "We shape every detail through your feedback and deliver organized brand guidelines ready to live everywhere.",
        "READY TO EXPRESS",
      ),
    ],
  },
  related: relatedBlock("branding"),
};

const marketing: ServiceDetail = {
  slug: "marketing",
  breadcrumb: [{ label: "SERVICES", href: "/services" }, { label: "MARKETING" }],
  meta: {
    title: "Marketing Services, Kochi",
    description:
      "Campaigns, social presence, content and retention journeys from IDEO Graphics in Kochi, built to keep people close long after the first hello.",
  },
  hero: {
    titleLines: ["DON’T JUST REACH PEOPLE.", "GIVE THEM A REASON TO STAY."],
    introLines: [
      "Real connection starts after the first hello. We turn stories into genuine",
      "conversations and experiences that keep people close long after purchase.",
    ],
    primaryAction: startConversation,
    image: {
      desktop: { src: "/images/services/marketing.png", width: 684, height: 692 },
      tablet: { src: "/images/services/marketing.png", width: 684, height: 692 },
      alt: "Marketing service illustration",
    },
    tagline: TAGLINE,
  },
  overview: {
    eyebrow: "01 / SERVICE DETAIL",
    titleLines: ["WHY THOUGHTFUL", "MARKETING MATTERS."],
    paragraphs: [
      "Noise is easy to make; trust takes time. When marketing respects people’s attention and culture, reaching out feels like an invitation rather than an interruption.",
      "We connect storytelling, strategy, and everyday touchpoints, helping brands build lasting relationships rather than fleeting impressions.",
    ],
    scope: [
      {
        title: "Campaigns & Brand Activation",
        description: "Designing focused campaigns and experiences that spark genuine curiosity and participation.",
      },
      {
        title: "Social & Community Presence",
        description: "Showing up consistently with a human voice that invites real dialogue, not one-way broadcasts.",
      },
      {
        title: "Content & Storytelling",
        description: "Shaping stories, visuals, and messages that resonate with how real people think and feel.",
      },
      {
        title: "Post-Purchase & Retention Journeys",
        description: "Nurturing relationships after the first step so customers stay engaged, valued, and connected.",
      },
    ],
    project: {
      image: img(
        "/images/services/web-design/related-marketing.webp",
        1230,
        1278,
        "Waste management website on a laptop with a green low-poly city",
      ),
    },
  },
  process: {
    eyebrow: "02 / OUR PROCESS",
    titleLines: ["FROM FIRST CONVERSATION", "TO FINAL CAMPAIGN."],
    steps: [
      step(
        "ALIGN",
        "We sit with your goals, audience culture, and message to define what meaningful connection looks like.",
        "SHARED PURPOSE",
      ),
      step(
        "EXPLORE",
        "We study how your audience behaves, listens, and shares to map channels and angles that fit naturally.",
        "INTENTIONAL FLOW",
      ),
      step(
        "CREATE",
        "We craft stories, visuals, and touchpoints that speak with warmth, clarity, and an unmistakable human rhythm.",
        "LIVING CONVERSATION",
      ),
      step(
        "REFINE & HAND OVER",
        "We tune messaging and assets from feedback and deliver clear, ready-to-run work for ongoing momentum.",
        "READY TO CONNECT",
      ),
    ],
  },
  related: relatedBlock("marketing"),
};

export const serviceDetails: ServiceDetail[] = [design, build, branding, marketing];

export const getServiceDetail = (slug: string) => serviceDetails.find((detail) => detail.slug === slug);

/** Bottom banner shared by the four service pages (doc: "Bottom CTA, common for all 4"). */
export const serviceCta = {
  title: "Have an Idea in Mind? Let’s Create It.",
  description: {
    desktop: "Forget the small talk. Tell us what you’re building, and let’s shape it together.",
    compact: "Forget the small talk. Tell us what you’re building, and let’s shape it together.",
  },
  primaryAction: { label: "Let’s Talk", href: "/contact" },
  secondaryAction: { label: "Mail Us" },
} as const;

import type { ServiceDetail } from "@/types/content";

/*
 * Service detail pages. Web Design is built from the Figma frames
 * 529:17909 (1920), 529:19267 (951), 529:18910 (768), 529:19148 (466) and
 * 529:19029 (375).
 *
 * Copy: the 1920 frame differs from the four smaller frames (scope items,
 * second paragraph, process steps, and a first related card titled
 * "RESEARCH" that shows Build's image and text). The smaller frames' copy is
 * used at every size until the final copy is confirmed.
 *
 * Placeholder: the featured project (Smith & Craft) and the related-card
 * images are mock-ups; confirm they are real, approved client work.
 */

const img = (src: string, width: number, height: number, alt: string) => ({ src, width, height, alt });

const webDesign: ServiceDetail = {
  slug: "web-design",
  breadcrumb: [
    { label: "SERVICES", href: "/services" },
    { label: "DESIGN", href: "/services#design" },
    { label: "WEB DESIGN" },
  ],
  meta: {
    title: "Web Design Services, Kochi",
    description:
      "User-centred, responsive website design from IDEO Graphics in Kochi: strategy, UX structure, visual design, prototypes and a clean handover to development.",
  },
  hero: {
    titleLines: ["USER-CENTERED", "WEB DESIGN."],
    introLines: [
      "Responsive, user-focused websites that make your",
      "message clear and your next steps simple to find.",
    ],
    primaryAction: { label: "Discuss Your IDEA", href: "/contact" },
    image: {
      desktop: { src: "/images/services/web-design/hero.webp", width: 736, height: 981 },
      tablet: { src: "/images/services/web-design/hero.webp", width: 736, height: 981 },
      alt: "Laptop balanced on a dark rock peak, its screen reading “Creating bold brands with purpose”",
    },
    tagline: "STRATEGY. EXPERIENCE. DESIGN. ALL CONNECTED.",
  },
  overview: {
    eyebrow: "01 / SERVICE DETAIL",
    titleLines: ["WHY THOUGHTFUL", "WEBSITE DESIGN MATTERS."],
    paragraphs: [
      "A good website does more than look appealing. It helps visitors understand what you offer and find what they need.",
      "Whether you are launching something new or rethinking what is already there, we design a clear path from first impression to next step.",
    ],
    scope: [
      {
        title: "Strategy & discovery",
        description: "A clear page hierarchy, navigation, and planned layouts that set content priorities.",
      },
      {
        title: "UX & structure",
        description: "Sitemaps, user journeys and wireframes that give every page a clear purpose.",
      },
      {
        title: "Visual & responsive design",
        description: "Design considerations for desktop, tablet, and mobile screens.",
      },
      {
        title: "Prototypes & handover",
        description: "Clickable previews and organised design files to support development.",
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
      {
        title: "ALIGN",
        description: "We get to know your audience, brand and goals. Together, we define what success looks like.",
        outcome: "OUTCOME / A CLEAR BRIEF",
      },
      {
        title: "EXPLORE",
        description: "We map the pages and key journeys, then test the structure through focused wireframes.",
        outcome: "OUTCOME / A STRONG FOUNDATION",
      },
      {
        title: "DESIGN",
        description: "We bring the experience to life with a distinctive visual direction and responsive layouts.",
        outcome: "OUTCOME / A COMPLETE DESIGN",
      },
      {
        title: "REFINE & HAND OVER",
        description: "We review together, refine the details and prepare an organised handover for development.",
        outcome: "OUTCOME / READY FOR THE BUILD",
      },
    ],
  },
  related: {
    eyebrow: "03 / OTHER OFFERINGS",
    titleLines: ["MORE WAYS", "WE CAN HELP."],
    description: "One team for every stage. Explore what else we can design for you.",
    // No Build, Branding or Marketing detail pages yet: the cards open that card on the Services page.
    services: [
      {
        title: "BUILD",
        description:
          "Turn your new design into a responsive website or digital platform, built to grow with your business.",
        linkLabel: "Explore build",
        href: "/services#build",
        image: img(
          "/images/services/web-design/related-build.webp",
          1400,
          1051,
          "Fashion store website between clothing rails",
        ),
      },
      {
        title: "BRANDING",
        description: "Create a clear story and distinctive identity that brings consistency to every touchpoint.",
        linkLabel: "Explore branding",
        href: "/services#branding",
        image: img(
          "/images/services/web-design/related-branding.webp",
          1400,
          1448,
          "Bridal fashion website on a laptop with a model in a red lehenga",
        ),
      },
      {
        title: "MARKETING",
        description: "Bring your brand to life through purposeful campaigns, social content and video production.",
        linkLabel: "Explore marketing",
        href: "/services#marketing",
        image: img(
          "/images/services/web-design/related-marketing.webp",
          1230,
          1278,
          "Waste management website on a laptop with a green low-poly city",
        ),
      },
    ],
  },
};

export const serviceDetails: ServiceDetail[] = [webDesign];

export const getServiceDetail = (slug: string) => serviceDetails.find((detail) => detail.slug === slug);

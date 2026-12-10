import type { ImageAsset, Project } from "@/types/content";

/**
 * Case studies. The first six come from the 1920 Figma frames on the
 * "Page 10" canvas (node 1297:45857): Telangana 1297:45908, Fitness 1297:45858,
 * Quotato 1297:45958, Weartual Reality 1297:46007, Smith and Craft 1297:46056,
 * Casatale 1297:46105. Hasta La Pista (last) is the older placeholder case from
 * desktop 527:31184, 951 529:18844, tablet 529:18644, mobile 529:18708.
 * Audit: docs/work-case-studies-audit.md.
 *
 * Pending (see docs/work-details.md):
 * - The page heading reads "LOREM IPSUM" (desktop, tablet) and
 *   "VORTEX VISION" (mobile); the real project name is not given.
 * - The copy names a real padel brand and the next case a real company, and
 *   the images (laptop, phones) do not show that brand. Real case studies are
 *   needed before launch.
 * - "Visit the website" has no URL in Figma.
 * - Kasten Fabriek only exists as the "next case" teaser.
 */
export const projects: Project[] = [
  {
    slug: "telangana",
    title: "THREADS OF\nTELANGANA",
    client: "TGSCO",
    year: 2026,
    summary:
      "A digital handloom platform connecting customers and merchants with Telangana’s rich weaving heritage through authentic products, traditional craftsmanship, and seamless commerce.",
    services: ["B2C EXPERIENCE", "B2B COMMERCE", "HANDLOOM", "E-COMMERCE", "DIGITAL PLATFORM", "TELANGANA HERITAGE"],
    website: { label: "Visit the website", href: "#", external: true },
    identityImage: {
      src: "/images/work/telangana/identity.jpg",
      alt: "Laptop on a wooden table showing the Telangana handloom website, beside a lit brass lamp and folded sarees",
      width: 1440,
      height: 706,
    },
    disciplines: [
      { title: "User's Experience", label: "AUTHENTIC HANDLOOM DISCOVERY" },
      { title: "Business Commerce", label: "SIMPLIFIED BULK ORDERING" },
      { title: "Cultural Heritage", label: "CELEBRATING TELANGANA WEAVING" },
    ],
    story: [
      {
        block: {
          title: "The brief",
          paragraphs: [
            "How can Telangana's traditional handloom industry connect with modern customers and business merchants through one digital platform? The challenge was to create an accessible shopping experience for individual buyers while providing a structured B2B platform for merchants to discover and purchase authentic handloom products.",
          ],
        },
        image: {
          src: "/images/work/telangana/campaign-1.jpg",
          alt: "A hand holding a phone with the Telangana handloom shopping app, in front of a traditional loom",
          width: 1440,
          height: 1542,
          frame: "1440 / 1542",
        },
      },
      {
        block: {
          title: "Our approach",
          paragraphs: [
            "We designed two connected digital experiences. The B2C platform focuses on product discovery, traditional weaving heritage and convenient online shopping. The B2B experience supports merchant registration, business addresses, bulk purchasing, order summaries and transparent pricing. Both experiences bring Telangana's handloom identity into a consistent digital ecosystem.",
          ],
        },
        image: {
          src: "/images/work/telangana/campaign-2.jpg",
          alt: "Two phones showing handloom product screens on a maroon ikat saree with jasmine flowers and thread spools",
          width: 1440,
          height: 1800,
          frame: "1440 / 1800",
        },
      },
      {
        block: {
          title: "The result",
          paragraphs: [
            "A unified digital commerce experience that connects customers, merchants and Telangana's handloom heritage. From discovering authentic GI-certified sarees to managing bulk business orders, the platform creates a structured journey for both individual shoppers and wholesale buyers.",
            "A digital destination celebrating traditional craftsmanship while supporting modern handloom commerce.",
          ],
        },
      },
    ],
  },
  {
    slug: "fitness",
    title: "FITNESS APP",
    client: "FITNESS APP",
    year: 2026,
    summary:
      "A mobile fitness experience designed to bring workouts, nutrition, daily activity and personal fitness goals together in one simple and organised platform.",
    services: ["MOBILE APP DESIGN", "UI/UX DESIGN", "FITNESS TRACKING", "WORKOUT PLANNING", "COPYWRITING", "ADS"],
    website: { label: "Visit the website", href: "#", external: true },
    identityImage: {
      src: "/images/work/fitness/identity.jpg",
      alt: "A hand holding a phone with a workout details screen, against a grey wall",
      width: 2400,
      height: 1087,
    },
    disciplines: [
      { title: "Activity Tracking", label: "A CLEAR VIEW OF DAILY PROGRESS" },
      { title: "Workout Planning", label: "STRUCTURED FITNESS ROUTINES" },
      { title: "Nutrition", label: "MEALS AND SUPPLEMENTS IN ONE PLACE" },
    ],
    story: [
      {
        block: {
          title: "The brief",
          paragraphs: [
            "How do you make everyday fitness easier to manage? An experience that brings workouts, nutrition and daily activity together. A platform where users can track their progress, organise their routines and stay connected with their fitness goals.",
          ],
        },
        image: {
          src: "/images/work/fitness/campaign-1.jpg",
          alt: "Hands holding two phones with a dark fitness app with lime-green accents, in a black studio",
          width: 1086,
          height: 1448,
          frame: "1440 / 1542",
        },
      },
      {
        block: {
          title: "Our approach",
          paragraphs: [
            "A user-focused fitness experience. We organised workouts, meals and supplements into dedicated sections. Daily progress is presented through activity cards, weekly streaks and progress charts. Dark visuals, lime-green accents and clear typography create a consistent and engaging interface.",
          ],
        },
        image: {
          src: "/images/work/fitness/campaign-2.jpg",
          alt: "A phone showing a fitness dashboard with activity cards and weekly streaks in the dark",
          width: 1122,
          height: 1402,
          frame: "1440 / 1800",
        },
      },
      {
        block: {
          title: "The result",
          paragraphs: [
            "A connected fitness platform where users can manage workouts, monitor daily activity and organise their nutrition. Every section is designed to make fitness information accessible, structured and easy to navigate.",
            "An organised experience that brings everyday fitness activities into one place.",
          ],
        },
      },
    ],
  },
  {
    slug: "quotato",
    title: "QUOTATO",
    client: "QUOTATO",
    year: 2026,
    summary:
      "A streamlined quotation management platform designed to simplify client handling, project configuration, and pricing workflows. It brings every stage of quotation creation into one organised workspace, making the process more efficient and transparent.",
    services: ["Web Application", "SaaS Dashboard", "Product Design"],
    website: { label: "Visit the website", href: "#", external: true },
    identityImage: {
      src: "/images/work/quotato/identity.jpg",
      alt: "A desktop monitor showing the Quotato quotation dashboard with a bar chart and statistics cards",
      width: 2400,
      height: 1174,
    },
    disciplines: [
      { title: "Product design", label: "END-TO-END PRODUCT EXPERIENCE" },
      { title: "UX strategy", label: "WORKFLOW AND INFORMATION ARCHITECTURE" },
      { title: "UI design", label: "DASHBOARD AND INTERFACE DESIGN" },
    ],
    story: [
      {
        block: {
          title: "The brief",
          paragraphs: [
            "The existing quotation process involves managing multiple client details, project requirements, room configurations, and pricing information. The challenge was to bring these elements together into a structured system that simplifies quotation creation while maintaining accuracy and clarity throughout the process.",
          ],
        },
        image: {
          src: "/images/work/quotato/campaign-1.jpg",
          alt: "A laptop showing a quotation form on a cream armchair in a warm room",
          width: 2400,
          height: 3020,
          frame: "1440 / 1542",
        },
      },
      {
        block: {
          title: "Our approach",
          paragraphs: [
            "We designed a step-by-step quotation workflow that guides users through client information, project requirements, room configurations, and budget calculations. A structured interface with reusable bundles, item-level details, and organised pricing helps users manage complex quotations with greater clarity.",
          ],
        },
        image: {
          src: "/images/work/quotato/campaign-2.jpg",
          alt: "A hand holding a phone with a green finance app against a blue sky",
          width: 1086,
          height: 1448,
          frame: "1440 / 1800",
        },
      },
      {
        block: {
          title: "The result",
          paragraphs: [
            "A unified quotation management experience that connects client management, project configuration, pricing, and document generation. Users can track quotation statuses, manage multiple versions, review detailed cost breakdowns, and generate professional quotation documents ready for download or printing.",
          ],
        },
      },
    ],
  },
  {
    slug: "weartual-reality",
    title: "WEARTUAL\nREALITY",
    client: "WEARTUAL REALITY",
    year: 2026,
    summary:
      "An AI-powered smart retail experience that brings virtual try-on technology into everyday shopping. Designed to connect digital product discovery with in-store interactions, the platform enables customers to explore collections, visualise outfits, and shop with greater confidence through an integrated shopping and kiosk experience.",
    services: ["AI-Powered Virtual Try-On", "Smart Retail Experience", "Ecommerce Platform"],
    website: { label: "Visit the website", href: "#", external: true },
    identityImage: {
      src: "/images/work/weartual-reality/identity.jpg",
      alt: "A shop-front kiosk showing a fashion store page that reads “Elevate Your Everyday”",
      width: 2400,
      height: 1176,
    },
    disciplines: [
      { title: "Product design", label: "ECOMMERCE & AI EXPERIENCE" },
      { title: "UX strategy", label: "WORKFLOW AND INFORMATION ARCHITECTURE" },
      { title: "UI design", label: "DASHBOARD AND INTERFACE DESIGN" },
    ],
    story: [
      {
        block: {
          title: "The brief",
          paragraphs: [
            "Traditional retail shopping often limits customers' ability to visualise how an outfit will look before making a purchase. The goal was to create a connected shopping experience that combines AI-powered virtual try-on technology with an intuitive digital storefront and in-store kiosk system.",
          ],
        },
        image: {
          src: "/images/work/weartual-reality/campaign-1.jpg",
          alt: "A kiosk in a shopping mall showing “Discover your perfect style today”",
          width: 2048,
          height: 1536,
          frame: "1440 / 1542",
        },
      },
      {
        block: {
          title: "Our approach",
          paragraphs: [
            "We designed a connected retail ecosystem with a structured shopping journey, allowing customers to browse collections, scan product QR tags, capture their appearance, and experience AI-generated virtual try-on previews.",
            "Alongside the customer experience, we developed dedicated kiosk, employee, and administration interfaces to manage inventory, orders, stores, branches, and platform performance.",
          ],
        },
        image: {
          src: "/images/work/weartual-reality/campaign-2.jpg",
          alt: "A shopper using a retail kiosk to browse outfits in a shopping mall",
          width: 2047,
          height: 1536,
          frame: "1440 / 1800",
        },
      },
      {
        block: {
          title: "The result",
          paragraphs: [
            "A comprehensive smart retail platform that connects online shopping with in-store digital experiences. Customers can discover products, preview outfits virtually, manage their shopping bags, and complete purchases, while store teams and administrators can efficiently manage daily operations through dedicated management interfaces.",
          ],
        },
      },
    ],
  },
  {
    slug: "smith-and-craft",
    title: "SMITH &\nCRAFT",
    client: "SMITH & CRAFT",
    year: 2026,
    summary:
      "A luxury jewellery ecommerce experience for a five-generation goldsmithing family from Kerala. Designed to bring the brand's heritage online, the platform lets customers explore curated collections, review certified product details, and co-create bespoke pieces with master craftsmen through a guided custom jewellery journey.",
    services: ["LUXURY JEWELLERY ECOMMERCE", "BESPOKE DESIGN JOURNEY", "HERITAGE BRAND EXPERIENCE"],
    website: { label: "Visit the website", href: "#", external: true },
    identityImage: {
      src: "/images/work/smith-and-craft/identity.jpg",
      alt: "A laptop on marble showing a jewellery website with the heading “A Legacy of Five Generations”, in a jewellery showroom",
      width: 1440,
      height: 706,
    },
    disciplines: [
      { title: "Product design", label: "ECOMMERCE & BESPOKE EXPERIENCE" },
      { title: "UX strategy", label: "CUSTOMER JOURNEY AND INFORMATION ARCHITECTURE" },
      { title: "UI design", label: "WEBSITE AND MOBILE INTERFACE DESIGN" },
    ],
    story: [
      {
        block: {
          title: "The brief",
          paragraphs: [
            "Smith & Craft carries forward a goldsmithing tradition spanning five generations, yet its in-house manufacturing, certified quality and bespoke expertise were hard to experience online. The goal was to create a digital storefront as refined as the jewellery itself, making it effortless to shop collections or request a custom piece.",
          ],
        },
        image: {
          src: "/images/work/smith-and-craft/campaign-1.jpg",
          alt: "A hand holding a phone showing the Smith & Craft mobile site in front of display cases of gold jewellery",
          width: 1440,
          height: 1542,
          frame: "1440 / 1542",
        },
      },
      {
        block: {
          title: "Our approach",
          paragraphs: [
            "We designed a heritage-led shopping journey, allowing customers to browse bridal, diamond, gold and gift collections, compare detailed product specifications, and buy with confidence through certified, hallmarked jewellery. Alongside the storefront, we built a guided custom jewellery flow, from sharing an idea and booking a consultation to reviewing design renders, together with checkout, wishlist, profile, blog and gallery experiences.",
          ],
        },
        image: {
          src: "/images/work/smith-and-craft/campaign-2.jpg",
          alt: "A desktop screen showing a diamond solitaire ring product page, beside a jewellery sketchbook",
          width: 1440,
          height: 1800,
          frame: "1440 / 1800",
        },
      },
      {
        block: {
          title: "The result",
          paragraphs: [
            "A complete luxury ecommerce platform across desktop and mobile that connects Smith & Craft's legacy with today's customers. Shoppers can discover collections, explore product details, save favourites and complete secure purchases, while those seeking something personal can work directly with the brand's craftsmen to create a bespoke heirloom.",
          ],
        },
      },
    ],
  },
  {
    slug: "casatale",
    title: "CASATALE\nINTERIORS",
    client: "CASATALE",
    year: 2025,
    summary:
      "A website for an interior design studio that creates timeless homes blending style, comfort and functionality. Designed to showcase completed projects and immersive 3D visualisations, the platform helps homeowners explore the studio's work, compare transparent interior packages, and begin their design journey with confidence.",
    services: ["INTERIOR DESIGN WEBSITE", "3D VISUALISATION SHOWCASE", "TRANSPARENT PACKAGE PRICING"],
    website: { label: "Visit the website", href: "#", external: true },
    identityImage: {
      src: "/images/work/casatale/identity.jpg",
      alt: "A laptop showing the Casatale Interiors website with the heading “Designs that fit your lifestyle, crafted with care”",
      width: 1440,
      height: 706,
    },
    disciplines: [
      { title: "Product design", label: "INTERIOR WEBSITE & BRAND EXPERIENCE" },
      { title: "UX strategy", label: "CUSTOMER JOURNEY AND CONTENT ARCHITECTURE" },
      { title: "UI design", label: "WEBSITE, MOBILE AND MOTION DESIGN" },
    ],
    story: [
      {
        block: {
          title: "The brief",
          paragraphs: [
            "Choosing an interior designer is a big decision, and homeowners often struggle to picture the final space or understand what it will cost. The goal was to create a website that builds trust from the first visit, presenting Casatale's craftsmanship, completed projects and pricing in a clear, inspiring way.",
          ],
        },
        image: {
          src: "/images/work/casatale/campaign-1.jpg",
          alt: "Three phones showing the Casatale Interiors mobile site on a cream and teal background",
          width: 1440,
          height: 1542,
          frame: "1440 / 1542",
        },
      },
      {
        block: {
          title: "Our approach",
          paragraphs: [
            "We designed an elegant, image-led experience that guides visitors from inspiration to enquiry, letting them browse completed projects, explore 3D visualisations, and follow a seamless design journey from first discussion to final space. Alongside the showcase, we introduced transparent kitchen, living and bedroom pricing, detailed 2BHK, 3BHK and premium packages, client testimonials, FAQs, a blog and a fully responsive mobile experience.",
          ],
        },
        image: {
          src: "/images/work/casatale/campaign-2.jpg",
          alt: "A desktop screen and phone showing Casatale project stories and package pricing",
          width: 1440,
          height: 1800,
          frame: "1440 / 1800",
        },
      },
      {
        block: {
          title: "The result",
          paragraphs: [
            "A refined interior design website that turns Casatale's portfolio into a compelling story. Homeowners can explore real projects, visualise designs before they decide, compare clear package pricing and connect with the team in a few simple steps, giving the studio a stronger digital presence built to turn visitors into enquiries.",
          ],
        },
      },
    ],
  },
  {
    slug: "hasta-la-pista",
    placeholder: true,
    title: "LOREM IPSUM",
    client: "HASTA LA PISTA",
    year: 2026,
    summary:
      "Animation, corporate films, event films and ads for padel brand Hasta La Pista, in a steady stream of content as outspoken as the brand itself.",
    services: ["ANIMATION", "CORPORATE FILMS", "EVENT FILMS", "CAMPAIGN CONTENT", "COPYWRITING", "ADS"],
    website: { label: "Visit the website", href: "#", external: true },
    identityImage: {
      src: "/images/work/hasta-la-pista/identity.png",
      alt: "A laptop showing the Paper app beside a table lamp and a glass on a blue desk",
      width: 1672,
      height: 941,
    },
    disciplines: [
      { title: "Engagement", label: "A STEADY STREAM OF CONTENT" },
      { title: "Motion design", label: "ORIGINAL ANIMATION" },
      { title: "Illustration", label: "DESIGNS FOR ONLINE ADS" },
    ],
    story: [
      {
        block: {
          title: "The brief",
          paragraphs: [
            "How do you build a content strategy that captures the speed, intensity and energy of Hasta La Pista? Social media assets that don’t ask for attention, they demand it. Designs that are consistent, placed with intent and fully in line with the brand vision.",
          ],
        },
        image: {
          src: "/images/work/hasta-la-pista/campaign-lets-play.png",
          alt: "A hand holding a phone with a learning app that reads “Grow more by learning together”, against an orange wall",
          width: 1122,
          height: 1402,
          frame: "1440 / 1542",
        },
      },
      {
        block: {
          title: "Our approach",
          paragraphs: [
            "Image-first content. Every week we create content that announces tournaments, introduces coaches and gets people engaging. Lime green and black as pure visual force. Bold typography. Minimal, direct and unmistakable.",
          ],
        },
        image: {
          src: "/images/work/hasta-la-pista/campaign-new-update.png",
          alt: "A hand holding a phone with a green finance app against a blue sky",
          width: 1086,
          height: 1448,
          frame: "1440 / 1800",
        },
      },
      {
        block: {
          title: "The result",
          paragraphs: [
            "A complete content library where Hasta La Pista can manage and publish its content. Every design is made to measure, with new assets every week.",
            "Content that fits seamlessly with a brand that knows exactly what it stands for.",
          ],
        },
      },
    ],
  },
];

/** What the "Next case" band needs to show a project. */
export type ProjectTeaser = Pick<Project, "slug" | "title" | "client" | "year" | "services"> & {
  image: Omit<ImageAsset, "alt">;
};

/**
 * Projects that only appear as a "next case" teaser so far. Kasten Fabriek
 * has no case study page in Figma; its link points at the planned route.
 * The background is Figma's crop of a page screenshot (1182 x 419 at source).
 */
const teasers: ProjectTeaser[] = [
  {
    slug: "kasten-fabriek",
    title: "KASTEN FABRIEK",
    client: "KASTEN FABRIEK",
    year: 2026,
    services: ["WEB DESIGN", "BRANDING", "WEBSITES", "3D CONFIGURATORS"],
    image: { src: "/images/work/kasten-fabriek/next-case-background.png", width: 1182, height: 419 },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/**
 * The case shown in the "Next case" band: the following real case in the list,
 * wrapping around. Figma shows Kasten Fabriek under every case, but it has no
 * page, so the band chains the cases that exist (open question in the audit).
 * The background stays Figma's Kasten Fabriek crop.
 */
export function getNextCase(project: Project): ProjectTeaser {
  const chain = projects.filter((p) => !p.placeholder);
  const index = chain.findIndex((p) => p.slug === project.slug);
  const next = chain[(index + 1) % chain.length];
  return {
    slug: next.slug,
    title: next.title.replace("\n", " "),
    client: next.client,
    year: next.year,
    services: next.services,
    image: teasers[0].image,
  };
}

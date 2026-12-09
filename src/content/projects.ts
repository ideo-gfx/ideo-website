import type { ImageAsset, Project } from "@/types/content";

/**
 * Case studies, copied from the Figma Work details frames
 * (desktop 527:31184, 951 529:18844, tablet 529:18644, mobile 529:18708).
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
    slug: "hasta-la-pista",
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
    // Six narrative sections. "Project brief", "Approach" and "Results" use the
    // Figma copy; "Challenge", "Design process" and "Solution" are DRAFT copy
    // written from it to show the layout, to be replaced with the real case study.
    story: [
      {
        block: {
          title: "Project brief",
          paragraphs: [
            "How do you build a content strategy that captures the speed, intensity and energy of Hasta La Pista? Social media assets that don’t ask for attention, they demand it. Designs that are consistent, placed with intent and fully in line with the brand vision.",
          ],
        },
      },
      {
        block: {
          title: "Challenge",
          paragraphs: [
            "Padel moves fast, and so does the feed. Hasta La Pista needed a steady weekly rhythm of tournaments, coaching news and campaigns without the brand losing its edge or its consistency along the way.",
            "Every asset had to work on its own in a crowded timeline, and still read as part of one recognisable system across social, ads and events.",
          ],
          points: [
            "New content every week, across several channels",
            "One visual language for animation, film, ads and stills",
            "Designs the in-house team can publish without starting from scratch",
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
          title: "Approach",
          paragraphs: [
            "Image-first content. Every week we create content that announces tournaments, introduces coaches and gets people engaging. Lime green and black as pure visual force. Bold typography. Minimal, direct and unmistakable.",
          ],
        },
      },
      {
        block: {
          title: "Design process",
          paragraphs: [
            "We worked in short weekly cycles, so the content could keep pace with the club calendar while the system behind it grew more complete.",
          ],
          steps: [
            {
              title: "Discover",
              text: "Workshops with the team to map the calendar, audiences and the tone of voice.",
            },
            { title: "Define", text: "A compact system of colour, type, grids and motion rules for every format." },
            { title: "Design", text: "Templates and original artwork for posts, stories, ads and event screens." },
            { title: "Deliver", text: "Weekly drops, reviewed together and published straight from the library." },
          ],
        },
      },
      {
        block: {
          title: "Solution",
          paragraphs: [
            "A flexible content system built on lime green, black and bold type, with ready-made layouts for every recurring moment: tournament announcements, coach introductions, results and campaigns.",
            "Original animation and film carry the same rules, so a short ad, an event film and a static post all feel like one brand.",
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
          title: "Results",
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

/** The case shown in the "Next case" band; Figma pairs Hasta La Pista with Kasten Fabriek. */
export function getNextCase(project: Project): ProjectTeaser {
  const order = [...projects.map((p) => p.slug), ...teasers.map((t) => t.slug)];
  const nextSlug = order[(order.indexOf(project.slug) + 1) % order.length];
  return teasers.find((t) => t.slug === nextSlug) ?? teasers[0];
}

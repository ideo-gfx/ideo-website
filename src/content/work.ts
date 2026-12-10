import { getProject } from "@/content/projects";
import type { WorkArtwork, WorkCard, WorkListing } from "@/types/content";

/**
 * Work listing (`/work`), copied from the Figma frames
 * 529:17787 (1920), 529:18623 (951), 529:18603 (768), 529:18579 (466) and
 * 529:18557 (375). Audit: docs/work-listing-audit.md.
 *
 * Each card opens the case its artwork belongs to (see `cases`) and takes its
 * title, tags and year from that case (`src/content/projects.ts`), so no card
 * shows a placeholder name.
 */

/* The 10 artworks used across the frames. `crop` copies Figma's image crop
   (percentages of the card image box) where the fill mode is CROP. */
const art = {
  tgsco: {
    src: "/images/work/listing/tgsco-laptop.jpg",
    alt: "A laptop on a dark desk showing the TGSCO handloom website’s About page",
    width: 1536,
    height: 1024,
  },
  hotel: {
    src: "/images/work/quotato/identity.jpg",
    alt: "A desktop monitor showing the Quotato quotation dashboard",
    width: 2400,
    height: 1174,
  },
  bridal: {
    src: "/images/work/fitness/campaign-1.jpg",
    alt: "A hand holding a phone with a dark fitness app with lime-green accents",
    width: 1086,
    height: 1448,
  },
  food: {
    src: "/images/work/casatale/campaign-1.jpg",
    alt: "Three phones showing the Casatale Interiors mobile site",
    width: 1440,
    height: 1542,
  },
  fashion: {
    src: "/images/work/listing/fashion-kiosk.jpg",
    alt: "A shop-front kiosk showing a fashion store page that reads “Elevate Your Everyday”",
    width: 1600,
    height: 1201,
    crop: { width: 99.95, height: 100, left: 0, top: 0 },
  },
  jewellery: {
    src: "/images/about/smith-craft-laptop.png",
    alt: "A laptop showing a jewellery website with the heading “A Legacy of Five Generations”",
    width: 1121,
    height: 1403,
  },
  lowaste: {
    src: "/images/work/fitness/campaign-2.jpg",
    alt: "A phone showing a fitness dashboard with activity cards in the dark",
    width: 1122,
    height: 1402,
  },
  plinth: {
    src: "/images/work/casatale/identity.jpg",
    alt: "A laptop showing the Casatale Interiors website",
    width: 1440,
    height: 706,
  },
  paper: {
    src: "/images/work/hasta-la-pista/identity.png",
    alt: "A laptop showing the Paper app beside a table lamp and a glass on a blue desk",
    width: 1672,
    height: 941,
  },
  phone: {
    src: "/images/work/hasta-la-pista/campaign-lets-play.png",
    alt: "A hand holding a phone with a learning app against an orange wall",
    width: 1122,
    height: 1402,
  },
} satisfies Record<string, WorkArtwork>;

/**
 * Which case study each artwork opens, matched by what the photo shows
 * (the Figma frames only name the TGSCO card). The old placeholder photos
 * (hotel, bridal, food, Lowaste, plinth) were replaced with images of the
 * Fitness, Quotato and Casatale cases (user request 2026-12-10).
 */
const cases = new Map<string, string>([
  [art.tgsco.src, "telangana"],
  [art.jewellery.src, "smith-and-craft"],
  [art.fashion.src, "weartual-reality"],
  [art.hotel.src, "quotato"],
  [art.bridal.src, "fitness"],
  [art.lowaste.src, "fitness"],
  [art.food.src, "casatale"],
  [art.plinth.src, "casatale"],
  [art.paper.src, "hasta-la-pista"],
  [art.phone.src, "hasta-la-pista"],
]);

/** Card text comes from the case itself: its name, up to three tags and its year. */
function caseFor(image: WorkArtwork) {
  const project = getProject(cases.get(image.src) ?? "hasta-la-pista")!;
  return {
    href: `/work/${project.slug}`,
    /* Hasta La Pista's own title is still "LOREM IPSUM", so its client name is used. */
    title: (project.placeholder ? project.client : project.title).replace("\n", " "),
    tags: project.services[0].toUpperCase(),
    year: String(project.year),
  };
}

/** Bride image as cropped on the 1920 left-edge card (529:17805). */
const bridalEdge: WorkArtwork = { ...art.bridal, crop: { width: 99.92, height: 99.91, left: 0.06, top: 0.05 } };

/* 1920 cards: "TGSCO" with service tags (shown on hover). */
const large = (image: WorkArtwork): WorkCard => {
  const { href, title, tags } = caseFor(image);
  return { title, meta: tags, image, href };
};

/* Smaller frames: name and year. */
const small = (image: WorkArtwork): WorkCard => {
  const { href, title, year } = caseFor(image);
  return { title, meta: year, image, href };
};

export const workListing: WorkListing = {
  title: "Our work",
  /*
   * 1920: one repeating tile, 3610 x 1800 frame px, tiled endlessly in every
   * direction. Columns follow the frame's spacing (588, 588, 629, repeating)
   * and every column is 200px lower than the one to its left. The cards at
   * x -348, 240, 828 and 1457 are the frame's own, so the first screen is the
   * Figma frame. The columns at -1565 and -977, and the third card at -348,
   * only appear while panning and reuse the frame's artworks.
   */
  canvas: {
    width: 3610,
    height: 1800,
    slots: [
      { x: -1565, y: -351, card: large(art.tgsco) },
      { x: -1565, y: 249, card: large(art.lowaste) },
      { x: -1565, y: 849, card: large(art.hotel) },
      { x: -977, y: -151, card: large(art.jewellery) },
      { x: -977, y: 449, card: large(art.food) },
      { x: -977, y: 1049, card: large(art.tgsco) },
      { x: -348, y: 49, card: large(art.plinth) },
      { x: -348, y: 649, card: large(bridalEdge) },
      { x: -348, y: 1249, card: large(art.tgsco) },
      { x: 240, y: -351, card: large(art.food) },
      { x: 240, y: 249, card: large(art.hotel) },
      { x: 240, y: 849, card: large(art.lowaste) },
      { x: 828, y: -151, card: large(art.fashion) },
      { x: 828, y: 449, card: large(art.bridal) },
      { x: 828, y: 1049, card: large(art.tgsco) },
      { x: 1457, y: 49, card: large(art.jewellery) },
      { x: 1457, y: 649, card: large(art.tgsco) },
      { x: 1457, y: 1249, card: large(art.tgsco) },
    ],
  },
  /*
   * Smaller frames: left, middle and right "Portfolio Column" (768 frame
   * order), five cards each, tiled endlessly in every direction. Figma's right
   * column has four; the fifth repeats its TGSCO card so the tile is even.
   */
  columns: [
    [small(art.tgsco), small(art.tgsco), small(art.tgsco), small(art.tgsco), small(art.tgsco)],
    [small(art.lowaste), small(art.paper), small(art.tgsco), small(art.phone), small(art.phone)],
    [small(art.tgsco), small(art.tgsco), small(art.tgsco), small(art.tgsco), small(art.tgsco)],
  ],
};

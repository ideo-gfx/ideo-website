import type { WorkArtwork, WorkCard, WorkListing } from "@/types/content";

/**
 * Work listing (`/work`), copied from the Figma frames
 * 529:17787 (1920), 529:18623 (951), 529:18603 (768), 529:18579 (466) and
 * 529:18557 (375). Audit: docs/work-listing-audit.md.
 *
 * Titles, tags and years are Figma placeholders ("TGSCO", "Lowaste"). Cards
 * whose artwork belongs to a case study open it (see `cases`); the rest still
 * open the placeholder case. Replace both per project before launch.
 */

/* Fallback for artworks that have no case study yet (hotel, bridal, food,
   Lowaste, plinth): the placeholder case, as before. */
const CASE_STUDY = "/work/hasta-la-pista";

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
    src: "/images/work/listing/hotel-tablet.jpg",
    alt: "A tablet showing a hotel website with the heading “Experience Hospitality Excellence”",
    width: 1448,
    height: 1086,
    crop: { width: 121.34, height: 113.81, left: -10.53, top: -6.56 },
  },
  bridal: {
    src: "/images/work/listing/bridal-laptop.jpg",
    alt: "A laptop showing a bridal wear store with the heading “Trendy Picks at Pocket-Friendly Prices”",
    width: 1547,
    height: 1600,
  },
  food: {
    src: "/images/work/listing/food-laptop.jpg",
    alt: "A laptop on a black plinth showing a venue website that reads “A haven for food and entertainment”",
    width: 736,
    height: 1221,
    crop: { width: 100, height: 256.74, left: 0, top: -119.05 },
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
    src: "/images/work/listing/lowaste-laptop.jpg",
    alt: "A laptop on a green plinth showing the Lowaste website, “Waste Management for a Greener Future”",
    width: 1230,
    height: 1278,
  },
  plinth: {
    src: "/images/work/listing/plinth-laptop.jpg",
    alt: "A laptop on a grey plinth showing a dark hotel website",
    width: 1600,
    height: 900,
    crop: { width: 99.99, height: 100, left: 0.01, top: 0 },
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
 * (the Figma frames only name the TGSCO card). Cases with no card artwork yet
 * (Fitness, Quotato, Casatale) are not reachable from the listing.
 */
const cases = new Map<string, { href: string; title: string }>([
  [art.tgsco.src, { href: "/work/telangana", title: "TGSCO" }],
  [art.jewellery.src, { href: "/work/smith-and-craft", title: "SMITH & CRAFT" }],
  [art.fashion.src, { href: "/work/weartual-reality", title: "WEARTUAL REALITY" }],
]);

const caseFor = (image: WorkArtwork) => cases.get(image.src) ?? { href: CASE_STUDY, title: "TGSCO" };

/** Bride image as cropped on the 1920 left-edge card (529:17805). */
const bridalEdge: WorkArtwork = { ...art.bridal, crop: { width: 99.92, height: 99.91, left: 0.06, top: 0.05 } };

/* 1920 cards: "TGSCO" with service tags (shown on hover). */
const large = (image: WorkArtwork): WorkCard => {
  const { href, title } = caseFor(image);
  return { title, meta: "WEB DESIGN · UI/UX · ECOMMERCE", image, href };
};

/* Smaller frames: name and year. */
const small = (image: WorkArtwork, title?: string, meta = "2025"): WorkCard => {
  const found = caseFor(image);
  return { title: title ?? found.title, meta, image, href: found.href };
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
    [small(art.lowaste, "Lowaste", "2026"), small(art.paper), small(art.tgsco), small(art.phone), small(art.phone)],
    [small(art.tgsco), small(art.tgsco), small(art.tgsco), small(art.tgsco), small(art.tgsco)],
  ],
};

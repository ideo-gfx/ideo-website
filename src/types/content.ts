/**
 * Content model shared by pages and, later, a CMS. Shapes follow the Figma
 * components; the actual service list is pending confirmation (the Services
 * page and the navigation menus in Figma list different services).
 */

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Link = {
  label: string;
  href: string;
  external?: boolean;
};

/** One row in a service card list, e.g. "UI/UX design". */
export type ServiceItem = {
  slug: string;
  title: string;
  href: string;
};

/** A service card on the Services page, e.g. "01 / DESIGN". */
export type ServiceCategory = {
  slug: "design" | "build" | "branding" | "marketing" | (string & {});
  order: number;
  title: string;
  description: string;
  /** Square-ish image beside the details (desktop). */
  image: ImageAsset;
  /** 640 x 210 crop used above the details on tablet and mobile. */
  imageWide: Omit<ImageAsset, "alt">;
  items: ServiceItem[];
};

export type NavItem = Link & {
  /** Mega menu groups shown under this item (desktop) or in a sub-panel (mobile). */
  groups?: { title: string; links: Link[] }[];
};

/** One discipline in the bordered row under the identity image, e.g. "Motion design". */
export type CaseDiscipline = {
  title: string;
  label: string;
};

/**
 * One narrative section of a case study (Project brief, Challenge, Approach,
 * Design process, Solution, Results). Only `title` and `paragraphs` are
 * required; the rest lets a long case study break up its text.
 */
export type CaseStoryBlock = {
  title: string;
  /** One entry per paragraph. */
  paragraphs: string[];
  /** Short bullet points shown after the paragraphs. */
  points?: string[];
  /** Numbered steps (e.g. the design process), shown as a grid of cards. */
  steps?: { title: string; text: string }[];
};

/**
 * A project shown on the Work listing and its case study page
 * (Figma "Work details — Hasta La Pista", 527:31184).
 */
export type Project = {
  slug: string;
  /** Large page heading. */
  title: string;
  client: string;
  year: number;
  summary: string;
  /** Service tags under the summary. */
  services: string[];
  /** External project site. Undefined hides the "Visit the website" button. */
  website?: Link;
  identityImage: ImageAsset;
  disciplines: CaseDiscipline[];
  /** Story blocks in page order, each optionally followed by a full-width image. */
  story: {
    block: CaseStoryBlock;
    /** `frame` is the Figma frame's width / height; the photo is cropped to fill it. */
    image?: ImageAsset & { frame: string };
  }[];
};

/** Card artwork on the Work listing. `crop` repeats Figma's CROP fill as
 * percentages of the image box; without it the image covers the box. */
export type WorkArtwork = ImageAsset & {
  crop?: { width: number; height: number; left: number; top: number };
};

/** A card on the Work listing (Figma "Projects-Card" 375:7173 / "Projects-Card small" 398:11235). */
export type WorkCard = {
  title: string;
  /** Service tags (1920) or year (smaller frames), right of the title. */
  meta: string;
  image: WorkArtwork;
  href: string;
};

export type WorkListing = {
  /** Visually hidden page heading; the frames have no visible title. */
  title: string;
  /** 1920 canvas: one tile (frame px) that repeats in every direction, and each card's top-left corner in it. */
  canvas: { width: number; height: number; slots: { x: number; y: number; card: WorkCard }[] };
  /** Three columns (left, middle, right) used below 1024px; the set repeats in every direction. */
  columns: WorkCard[][];
};

/** A numbered section on a legal page (Privacy policy, Terms & Conditions). */
export type LegalSection = {
  /** Anchor used by the "On this page" list. */
  id: string;
  title: string;
  /** Paragraphs; a "\n" inside one is a line break. */
  paragraphs: string[];
};

/** A legal page: dark hero, optional draft notice, numbered sections. */
export type LegalDocument = {
  eyebrow: string;
  titleLines: string[];
  subtitle: string;
  /** Shown while the copy is awaiting legal review. Remove for the final text. */
  draft?: { label: string; text: string };
  sections: LegalSection[];
};

/** One numbered item in a service detail's scope list, e.g. "01 Strategy & discovery". */
export type ServiceScopeItem = { title: string; description: string };

/** One card in the "Our process" grid. */
export type ProcessStep = { title: string; description: string; outcome: string };

/** A card in the "More ways we can help" row on a service detail page. */
export type RelatedService = {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  image: ImageAsset;
};

/** A service detail page, e.g. /services/web-design (Figma 529:17909). */
export type ServiceDetail = {
  slug: string;
  /** Breadcrumb trail shown above the hero title on small screens. */
  breadcrumb: readonly { label: string; href?: string }[];
  meta: { title: string; description: string };
  /** Same shape as the Services hero; rendered by the shared PageHero. */
  hero: {
    titleLines: readonly string[];
    introLines: readonly string[];
    primaryAction: Link;
    image: {
      desktop: Omit<ImageAsset, "alt">;
      tablet: Omit<ImageAsset, "alt">;
      alt: string;
    };
    tagline: string;
  };
  overview: {
    eyebrow: string;
    /** Tablet line breaks; mobile and desktop wrap to their own widths. */
    titleLines: readonly string[];
    paragraphs: readonly string[];
    scope: readonly ServiceScopeItem[];
    project: { image: ImageAsset; caption: string };
  };
  process: { eyebrow: string; titleLines: readonly string[]; steps: readonly ProcessStep[] };
  related: { eyebrow: string; titleLines: readonly string[]; description: string; services: readonly RelatedService[] };
};

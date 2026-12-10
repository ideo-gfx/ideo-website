import { serviceCategories } from "@/content/services";
import type { Link, NavItem } from "@/types/content";

/*
 * Navigation copied from the Figma Navbar component (852:58353).
 * The Service dropdown (desktop, tablet and mobile) lists the same four
 * categories and links as the Services page cards (requested 2026-12-10).
 * Mobile "Tools" and "Studio" go to About and Contact, as the Figma
 * prototype links them (Navbar 909:29070). "Pricing" has no page or
 * prototype link, so it opens the Home page pricing section.
 */

/** Service menu groups: the four categories of the Services page, each with the same links as its card. */
const serviceMenuGroups = (format: (title: string) => string = (title) => title) =>
  serviceCategories.map((category) => ({
    title: format(category.title),
    links: category.items.map(({ title, href }) => ({ label: title, href })),
  }));

/** Desktop and tablet bar (state=Navbar, Navbar-medium). */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Service", href: "/services", groups: serviceMenuGroups() },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

/** Mobile menu (state=Navbar small-expanded / small-services open). */
export const mobileNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", groups: serviceMenuGroups((title) => title.toUpperCase()) },
  { label: "Work", href: "/work" },
  { label: "Tools", href: "/about" },
  { label: "Studio", href: "/contact" },
  { label: "Pricing", href: "/#pricing" },
];

export const contactLink: Link = { label: "Contact", href: "/contact" };

/** Footer "Pages" column. */
export const footerPages: Link[] = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Works", href: "/work" },
  { label: "Contact us", href: "/contact" },
];

/** Footer "Follow us" column. Profile URLs are not in Figma yet (pending). */
export const footerSocial: (Omit<Link, "href"> & { href?: string })[] = [
  { label: "LinkedIn" },
  { label: "Instagram" },
  { label: "Facebook" },
];

export const legalLinks: Link[] = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];

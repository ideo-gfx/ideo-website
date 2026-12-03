import type { Link, NavItem } from "@/types/content";

/*
 * Navigation copied from the Figma Navbar component (852:58353).
 * The desktop/tablet mega menu, the mobile menu and the Services page list
 * different services; each is kept as drawn until the final list is agreed.
 * Mobile "Tools" and "Studio" go to About and Contact, as the Figma
 * prototype links them (Navbar 909:29070). "Pricing" has no page or
 * prototype link, so it opens the Home page pricing section.
 */

/** Desktop and tablet bar (state=Navbar, Navbar-medium). */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Service",
    href: "/services",
    groups: [
      { title: "design", links: [{ label: "Web Design", href: "/services/web-design" }, l("Branding")] },
      { title: "build", links: [l("Websites"), l("Mobile Apps"), l("Saas Applications"), l("UX Audit")] },
      { title: "branding", links: [l("Logo Design")] },
      { title: "Marketing", links: [l("Digital Marketing")] },
      { title: "How we works ?", links: [l("Digital Marketing")] },
    ],
  },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

/** Mobile menu (state=Navbar small-expanded / small-services open). */
export const mobileNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    groups: [
      {
        title: "DESIGN",
        links: [{ label: "Web design", href: "/services/web-design" }, l("Branding"), l("Animation")],
      },
      {
        title: "BUILD",
        links: [
          l("Websites"),
          l("Apps"),
          l("AI implementation"),
          l("AI automation"),
          l("3D configurators"),
          l("Maintenance & hosting"),
        ],
      },
      { title: "FILM", links: [l("Corporate films"), l("Event films"), l("Photography")] },
    ],
  },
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

/** Menu entries are labels only in Figma; each links to the Services page until detail pages exist. */
function l(label: string): Link {
  return { label, href: "/services" };
}

/**
 * Site-wide settings and contact details, taken from the Figma footer.
 * Navigation and service lists are deliberately not defined yet: the Figma
 * menus and the Services page disagree, and the final list is pending.
 */
export const siteConfig = {
  name: "IDEO Graphics",
  shortName: "IDEO",
  description: "UI/UX, website and app design from our Kochi team, bringing clarity to every stage of your product.",
  url: siteUrl(),
  locale: "en_IN",
  contact: {
    email: "info@ideogfx.com",
    phone: "+91 892 170 0822",
    address: {
      street: "5H1, BCG Residency Towers, Opp. CSEZ, Seaport-Airport Road, Kakkanad",
      locality: "Kochi",
      region: "Kerala",
      postalCode: "682 037",
      country: "IN",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;

/**
 * Public site URL for canonical links, sitemap.xml and social cards.
 * NEXT_PUBLIC_SITE_URL wins; on Vercel it falls back to the deployment's own
 * domain, so canonical tags never point at localhost.
 */
function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  const vercelHost =
    process.env.VERCEL_ENV === "production" ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_URL;
  return vercelHost ? `https://${vercelHost}` : "http://localhost:3000";
}

import localFont from "next/font/local";

/**
 * Space Grotesk, the only typeface in the IDEO Graphics design system.
 * Self-hosted variable font (weights 300-700, SIL Open Font License, see
 * src/fonts/OFL.txt) so builds never depend on a third-party font CDN.
 */
export const spaceGrotesk = localFont({
  src: [
    {
      path: "../fonts/SpaceGrotesk-Variable-latin.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../fonts/SpaceGrotesk-Variable-latin-ext.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

/**
 * Barlow Condensed 500, used only for the prices on the Home page "Build your
 * price" cards (SIL Open Font License). Latin subset, self-hosted.
 */
export const barlowCondensed = localFont({
  src: [{ path: "../fonts/BarlowCondensed-500-latin.woff2", weight: "500", style: "normal" }],
  variable: "--font-barlow-condensed",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

import { ButtonHoverFx } from "@/components/ui";
import type { Metadata, Viewport } from "next";

import { siteConfig } from "@/config/site";
import { spaceGrotesk } from "@/lib/fonts";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | UI/UX, Web and Brand Design Studio, Kochi`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
  },
};

export const viewport: Viewport = {
  themeColor: "#171717",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={spaceGrotesk.variable}>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-pill bg-action px-4 py-2 text-on-action focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        {children}
        <ButtonHoverFx />
      </body>
    </html>
  );
}

import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { CtaBanner } from "@/components/sections";
import { AboutHero, AboutStudio, Achievements, ClientLogos, Journey, SelectedWork } from "@/components/sections/about";
import { HomeTeam, RevealOnScroll } from "@/components/sections/home";
import { siteConfig } from "@/config/site";
import { aboutHero, aboutStudio, achievements, clientLogos, journey, selectedWork } from "@/content/about";
import { ctaBanner } from "@/content/services";
import { barlowCondensed } from "@/lib/fonts";

import "@/styles/home.css";

export const metadata: Metadata = {
  title: "About the Studio, Kochi",
  description:
    "IDEO Graphics is a digital design team in Kochi creating user-centred websites, apps and brands: strategy, design and usability in one studio.",
  alternates: { canonical: "/about" },
};

/**
 * About us page, built from the Figma Dev Hand-off frames 993:27900 (1920),
 * 993:26074 (951), 993:27298 (768), 993:25413 (466) and 993:26644 (375).
 * Audit and open questions: docs/about-page-audit.md.
 */
export default function AboutPage() {
  return (
    <SiteShell>
      <AboutHero {...aboutHero} />
      <ClientLogos {...clientLogos} />
      <AboutStudio {...aboutStudio} />
      <Achievements {...achievements} />
      <Journey {...journey} />
      <SelectedWork {...selectedWork} />
      {/* Same team + careers section as the home page */}
      <div className={`home-page ${barlowCondensed.variable}`}>
        <RevealOnScroll />
        <HomeTeam />
      </div>
      <CtaBanner
        {...ctaBanner}
        secondaryAction={{ ...ctaBanner.secondaryAction, href: `mailto:${siteConfig.contact.email}` }}
      />
    </SiteShell>
  );
}

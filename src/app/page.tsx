import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { CtaBanner, ServicesMarquee } from "@/components/sections";
import {
  HomeFeature,
  HomeHero,
  HomePricing,
  HomeProcess,
  HomeServices,
  HomeShowreel,
  HomeTeam,
  HomeTestimonials,
  HomeWorks,
  RevealOnScroll,
} from "@/components/sections/home";
import { siteConfig } from "@/config/site";
import { homeMarqueeItems } from "@/content/home";
import { ctaBanner } from "@/content/services";
import { barlowCondensed } from "@/lib/fonts";

import "@/styles/home.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Home page (Figma "home page" 529:17723), ported from the ideo-gfx/ideo-website
 * React build. Navbar, footer, services marquee and the "Have an Idea in Mind?"
 * banner are the shared site components, so they match every other page.
 */
export default function Home() {
  return (
    <SiteShell>
      <div className={`home-page ${barlowCondensed.variable}`}>
        <RevealOnScroll />
        <HomeHero />
      </div>
      <ServicesMarquee items={homeMarqueeItems} />
      <div className={`home-page ${barlowCondensed.variable}`}>
        <HomeServices />
        <HomeFeature />
        <HomeShowreel />
        <HomeWorks />
        <HomeTestimonials />
        <HomeProcess />
        <HomePricing />
        <HomeTeam />
      </div>
      <CtaBanner
        {...ctaBanner}
        secondaryAction={{ ...ctaBanner.secondaryAction, href: `mailto:${siteConfig.contact.email}` }}
      />
    </SiteShell>
  );
}

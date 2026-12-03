/* eslint-disable @next/next/no-img-element -- small SVG logos, positioned exactly as in Figma */
import Image from "next/image";
import type { CSSProperties } from "react";

import { Button } from "@/components/ui";
import { clientLogos, homeAssets, type ClientLogo } from "@/content/home";

function Logo({ logo }: { logo: ClientLogo }) {
  if (logo.gpay) {
    return (
      <span className="logo-tile" title={logo.name}>
        <img src={homeAssets.gpayPay} alt="" style={{ position: "absolute", inset: "34.51% 16.26% 26.23% 43.51%" }} />
        <img src={homeAssets.gpayG} alt="" style={{ position: "absolute", inset: "32.11% 62.95% 33.23% 13.96%" }} />
        <span className="sr-only">{logo.name}</span>
      </span>
    );
  }
  return (
    <span className="logo-tile" title={logo.name}>
      <img src={logo.src} alt={logo.name} style={{ position: "absolute", inset: logo.inset ?? 0 }} />
    </span>
  );
}

/** Hero with the "Trusted by" logo strip (Figma home page 529:17723). */
export function HomeHero() {
  return (
    <section id="top" data-theme="light" className="hero section-light">
      <div className="hero__inner home-container">
        <div className="hero__copy">
          <h1 className="hero__title">DESIGNING DIGITAL EXPERIENCES.</h1>
          <p className="hero__lead">
            From Kochi, we create thoughtful digital experiences through user-focused UI/UX, website and app design, and
            brand-led visual systems. From the first idea to the final interface, we make every interaction purposeful.
          </p>
          <div className="hero__actions">
            <Button href="/services" size="lg">
              Explore Our Services
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Start a Project
            </Button>
          </div>
          <div className="clients">
            <span className="clients__label">TRUSTED BY</span>
            <span className="clients__divider" aria-hidden="true" />
            <div className="clients__viewport marquee" aria-label="Clients">
              <div className="marquee-track clients__track" style={{ "--marquee-duration": "20s" } as CSSProperties}>
                {[0, 1].map((copy) => (
                  <div className="clients__set" key={copy} aria-hidden={copy === 1 || undefined}>
                    {clientLogos.map((logo) => (
                      <Logo key={logo.name} logo={logo} />
                    ))}
                  </div>
                ))}
              </div>
              <div className="clients__fade" />
            </div>
          </div>
        </div>
        <div className="hero__media">
          <Image
            src={homeAssets.hero}
            alt="Tablet showing a digital product designed by IDEO"
            fill
            preload
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}

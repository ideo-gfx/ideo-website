import { DotRingField } from "@/components/ui";
import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { CtaBanner, PageHero, SectionIntro, ServiceCard, ServicesMarquee } from "@/components/sections";
import { siteConfig } from "@/config/site";
import { ctaBanner, marqueeItems, serviceCategories, servicesHero, servicesIntro } from "@/content/services";

export const metadata: Metadata = {
  title: "Design, Build, Branding and Marketing Services, Kochi",
  description:
    "IDEO Graphics designs and builds websites, apps and brands in Kochi: UI/UX design, web development, branding and digital marketing from one studio.",
  alternates: { canonical: "/services" },
};

/** Services page, built from Figma frame 852:56893 (desktop), 529:20193 (tablet) and 529:20294 (mobile). */
export default function ServicesPage() {
  return (
    <SiteShell>
      <PageHero {...servicesHero} />
      <ServicesMarquee items={marqueeItems} />

      <section
        id="what-we-do"
        data-theme="dark"
        aria-labelledby="what-we-do-title"
        className="relative isolate overflow-clip bg-surface py-section text-fg"
      >
        <DotRingField />
        <div className="container-content flex flex-col gap-8 lg:gap-[4.875rem]">
          <SectionIntro id="what-we-do-title" {...servicesIntro} />
          <div className="flex flex-col gap-6 lg:gap-2.5">
            {serviceCategories.map((category) => (
              <ServiceCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        {...ctaBanner}
        secondaryAction={{ ...ctaBanner.secondaryAction, href: `mailto:${siteConfig.contact.email}` }}
      />
    </SiteShell>
  );
}

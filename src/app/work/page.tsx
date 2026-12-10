import type { Metadata } from "next";

import { DotRingField } from "@/components/ui";
import { SiteShell } from "@/components/layout/site-shell";
import { WorkCanvas, WorkColumns } from "@/components/sections/work-listing";
import { workListing } from "@/content/work";

export const metadata: Metadata = {
  title: "Our Work: Websites, Apps and Brands",
  description:
    "Selected IDEO Graphics projects from Kochi: websites, e-commerce, UI/UX and brand work for hospitality, fashion, retail and more.",
  alternates: { canonical: "/work" },
};

/**
 * Work listing, built from Figma 529:17787 (1920), 529:18623 (951),
 * 529:18603 (768), 529:18579 (466) and 529:18557 (375).
 * The frames show only the navbar over a canvas of project cards: no
 * heading, CTA banner or footer. The canvas fills the screen and pans
 * endlessly in every direction. Audit: docs/work-listing-audit.md.
 */
export default function WorkPage() {
  return (
    <SiteShell footer={false}>
      <section
        data-theme="dark"
        aria-labelledby="work-title"
        className="@container relative isolate h-svh overflow-clip bg-neutral-900"
      >
        <DotRingField />
        <h1 id="work-title" className="sr-only">
          {workListing.title}
        </h1>
        <WorkCanvas canvas={workListing.canvas} />
        <WorkColumns columns={workListing.columns} />
      </section>
    </SiteShell>
  );
}

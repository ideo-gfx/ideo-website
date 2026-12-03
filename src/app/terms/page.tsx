import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { LegalPage } from "@/components/sections";
import { terms } from "@/content/terms";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for using the IDEO Graphics website and how they relate to project agreements.",
  alternates: { canonical: "/terms" },
  // The copy is a draft awaiting legal review: keep it out of search results until it is final.
  robots: terms.draft ? { index: false, follow: true } : undefined,
};

/** Terms & Conditions, built from Figma frame 997:14902 (same layout as the Privacy policy). */
export default function TermsPage() {
  return (
    <SiteShell>
      <LegalPage document={terms} />
    </SiteShell>
  );
}

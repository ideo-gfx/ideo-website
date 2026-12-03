import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { LegalPage } from "@/components/sections";
import { privacyPolicy } from "@/content/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How IDEO Graphics handles personal information shared through this website and project enquiries.",
  alternates: { canonical: "/privacy-policy" },
  // The copy is a draft awaiting legal review: keep it out of search results until it is final.
  robots: privacyPolicy.draft ? { index: false, follow: true } : undefined,
};

/** Privacy policy, built from Figma frame 997:14966. */
export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <LegalPage document={privacyPolicy} />
    </SiteShell>
  );
}

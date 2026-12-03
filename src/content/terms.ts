import type { LegalDocument } from "@/types/content";

/*
 * Terms & Conditions copy, taken word for word from Figma frame 997:14902
 * ("Terms & Conditions", Prototyping and Interactions page).
 *
 * DRAFT PLACEHOLDER — NOT FINAL LEGAL TEXT.
 * The Figma copy is itself a draft for legal review: it describes what the
 * final terms should say rather than stating them. Replace every section with
 * the approved terms and set `draft` to undefined before launch.
 */
export const terms: LegalDocument = {
  eyebrow: "LEGAL  /  01",
  titleLines: ["TERMS &", "CONDITIONS."],
  subtitle: "Clear expectations. Better collaboration.",
  draft: {
    label: "DRAFT — FOR LEGAL REVIEW",
    text: "Not yet effective. Confirm the legal entity, effective date, governing law and project terms before publication. This draft is not legal advice.",
  },
  sections: [
    {
      id: "using-this-website",
      title: "Using this website",
      paragraphs: [
        "These draft Terms & Conditions describe the proposed rules for using the IDEO Graphics website. By using the website, you agree to comply with applicable law and these terms once they have been finalised and published. If you do not agree, please stop using the website.",
      ],
    },
    {
      id: "services-and-project-agreements",
      title: "Our services & project agreements",
      paragraphs: [
        "We present creative, branding and digital design services on this website. Website content is general information, not a binding offer. Project scope, deliverables, timelines, fees, payment terms, revisions and cancellation rights must be set out in a separate written agreement. If that agreement conflicts with these website terms, the project agreement governs the services.",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      paragraphs: [
        "Use the website only for lawful purposes. Do not attempt unauthorised access, introduce malicious software, interfere with the website or collect personal information without permission. Do not submit material that infringes another person’s rights or contains unlawful, misleading or harmful content.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      paragraphs: [
        "Unless otherwise identified, website designs, text, graphics and other materials belong to IDEO Graphics or their respective licensors. You may view them for personal or internal business evaluation. Reproduction, distribution or commercial reuse requires permission, except where permitted by law. Ownership and licensing of client deliverables are governed by the relevant project agreement.",
      ],
    },
    {
      id: "information-you-submit",
      title: "Information you submit",
      paragraphs: [
        "When you contact us, provide information you are entitled to share. You retain rights in your materials and allow us to use them as needed to respond to your enquiry or discuss your project. Please do not send confidential or sensitive information before suitable confidentiality arrangements are agreed. Our Privacy Policy explains how personal information is handled.",
      ],
    },
    {
      id: "pricing-estimates-availability",
      title: "Pricing, estimates & availability",
      paragraphs: [
        "Any prices, packages or timelines shown on the website are indicative unless expressly stated otherwise in a written offer. Final fees, taxes, third-party costs and schedules depend on the agreed scope. A request or enquiry does not reserve capacity or create a service contract.",
      ],
    },
    {
      id: "third-party-content-and-links",
      title: "Third-party content & links",
      paragraphs: [
        "The website may refer or link to third-party websites, tools or content. Those services have their own terms and privacy policies. A link is not an endorsement, and IDEO Graphics does not control third-party content, availability or practices.",
      ],
    },
    {
      id: "disclaimers-and-liability",
      title: "Disclaimers & liability",
      paragraphs: [
        "We aim to keep website information accurate, but it may contain errors or become outdated. To the extent permitted by applicable law, the website is provided “as is” without guarantees of uninterrupted availability or fitness for a particular purpose. Nothing in these terms excludes rights or liabilities that cannot lawfully be excluded. Service-related liability must be addressed in the project agreement.",
      ],
    },
    {
      id: "changes-law-and-disputes",
      title: "Changes, law & disputes",
      paragraphs: [
        "These terms may change when the website or applicable requirements change. Revised terms should show their effective date and apply prospectively, subject to any notice required by law. Governing law, dispute resolution and court jurisdiction must be confirmed for the operating legal entity before this draft is published.",
      ],
    },
    {
      id: "contact-us",
      title: "Contact us",
      paragraphs: [
        "For questions about these terms, contact info@ideogfx.com.",
        "IDEO Graphics\n5H1, BCG Residency Towers, Opp. CSEZ, Seaport-Airport Road, Kakkanad, Kochi, Kerala 682 037.",
      ],
    },
  ],
};

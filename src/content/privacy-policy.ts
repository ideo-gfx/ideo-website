import type { LegalDocument } from "@/types/content";

/*
 * Privacy policy copy, taken word for word from Figma frame 997:14966
 * ("Privacy Policy", Prototyping and Interactions page).
 *
 * DRAFT PLACEHOLDER — NOT FINAL LEGAL TEXT.
 * The Figma copy is itself a draft for legal review: it describes what the
 * final policy should say rather than stating it. Replace every section with
 * the approved policy text and set `draft` to undefined before launch.
 */
export const privacyPolicy: LegalDocument = {
  eyebrow: "LEGAL  /  02",
  titleLines: ["PRIVACY", "POLICY."],
  subtitle: "Your information. Handled with care.",
  draft: {
    label: "DRAFT — FOR LEGAL REVIEW",
    text: "Not yet effective. Confirm the legal entity, data collected, vendors, cookies, retention and applicable privacy requirements before publication. This draft is not legal advice.",
  },
  sections: [
    {
      id: "who-this-policy-covers",
      title: "Who this policy covers",
      paragraphs: [
        "This draft describes how IDEO Graphics proposes to explain its handling of personal information when you browse this website, make an enquiry or discuss a project. It does not replace a client data-processing agreement. The full legal name of the organisation responsible for your information and this policy’s effective date must be confirmed before publication.",
      ],
    },
    {
      id: "information-we-collect",
      title: "Information we collect",
      paragraphs: [
        "When you contact us, we may receive your name, email address, phone number, organisation, project requirements and any information you choose to include. Please avoid sending sensitive personal information unless it is necessary and agreed in advance.",
        "Website hosting and related services may process technical information such as IP address, browser, device type, pages requested and timestamps. Confirm the actual collection methods, forms and tools before publishing this policy.",
      ],
    },
    {
      id: "how-information-is-used",
      title: "How & why information is used",
      paragraphs: [
        "Information may be used to respond to enquiries, prepare proposals, manage client relationships, deliver agreed services, maintain records and protect the website. Marketing messages require an appropriate lawful basis and an effective way to opt out.",
        "Where applicable law requires a lawful basis, the final policy should identify the basis for each purpose—for example, steps requested before a contract, legal obligations, consent or a properly assessed legitimate interest.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies & similar technologies",
      paragraphs: [
        "Cookies and similar technologies can support website functionality, preferences, analytics or embedded media. The final policy must identify the technologies actually used, their providers, purposes and durations.",
        "Where required, obtain consent before using non-essential technologies and allow users to withdraw it as easily as they gave it. Browser settings can also control cookies, although some features may be affected. Do not describe a consent control as available until it has been implemented.",
      ],
    },
    {
      id: "sharing-and-transfers",
      title: "Sharing & international transfers",
      paragraphs: [
        "Information may need to be shared with service providers supporting hosting, communications, project delivery or professional advice, and where disclosure is legally required. Access should be limited to the purpose for which it is needed.",
        "Confirm the actual recipients, any advertising or data-sale practices, countries of processing and applicable transfer safeguards. This draft does not assert that a particular vendor, transfer mechanism or “no sale” commitment is in place.",
      ],
    },
    {
      id: "retention",
      title: "How long information is kept",
      paragraphs: [
        "Personal information should be retained only for the relevant purpose and any applicable legal, accounting or dispute-related requirements, then deleted or anonymised as appropriate.",
        "Before publication, confirm retention periods or meaningful criteria for enquiries, client records, technical logs and backups. An enquiry should not be kept indefinitely simply because it was submitted through the website.",
      ],
    },
    {
      id: "security",
      title: "Keeping information secure",
      paragraphs: [
        "Appropriate technical and organisational safeguards should reflect the nature of the information and the risks of processing it. No online transmission or storage method is completely secure, so absolute security cannot be guaranteed.",
        "The final policy should accurately describe relevant safeguards without disclosing security-sensitive details. If you suspect that information shared with IDEO Graphics has been compromised, contact info@ideogfx.com.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights & choices",
      paragraphs: [
        "Depending on your location and applicable law, you may have rights to access, correct, erase or receive a copy of your information, restrict or object to processing, or withdraw consent. Withdrawal does not affect processing that was lawful before withdrawal. You may also be entitled to complain to the relevant data-protection authority.",
        "Send requests to info@ideogfx.com. We may need to verify your identity and understand your request. Applicable exceptions and legal response periods may apply. You can ask us to stop direct marketing at any time.",
      ],
    },
    {
      id: "children-and-external-websites",
      title: "Children & external websites",
      paragraphs: [
        "This website presents professional creative and digital services and is not intended to solicit personal information from children. If you believe a child has provided personal information, contact us so the matter can be assessed and the information removed where appropriate.",
        "External websites and embedded third-party services may have separate privacy policies. Review those policies before sharing information with them. Confirm any embedded services used on this website before publication.",
      ],
    },
    {
      id: "updates-and-enquiries",
      title: "Updates & privacy enquiries",
      paragraphs: [
        "When this policy is finalised, it should show an effective date. Material changes should be communicated as required by applicable law. Check this page for the current published version.",
        "For privacy questions or requests: info@ideogfx.com\nIDEO Graphics, 5H1, BCG Residency Towers, Opp. CSEZ, Seaport-Airport Road, Kakkanad, Kochi, Kerala 682 037.",
      ],
    },
  ],
};

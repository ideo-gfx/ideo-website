/*
 * Contact us page copy, from Figma frames 529:20475 (desktop 1920),
 * 529:20327 (tablet 768) and 529:20411 (mobile 375). Where the frames disagree
 * the desktop copy is used unless noted; see docs/contact-page-audit.md.
 */

export const contactHero = {
  titleLines: ["LET’S CREATE", "SOMETHING", "MEANINGFUL."],
  // Line breaks as drawn on desktop and tablet; mobile wraps freely.
  introLines: [
    "Have a product idea, a website to design, or an existing experience",
    "you want to improve? Tell us a little about your project.",
    "We’d love to understand your goals and explore how we can work together.",
  ],
  action: { label: "Start a project", href: "#start-a-project" },
  promise: "We reply within one working day.",
  image: {
    src: "/images/contact/hero.png",
    width: 720,
    height: 1080,
    // Decorative 3D render; the heading carries the meaning.
    alt: "",
  },
} as const;

export const sayHello = {
  eyebrow: "01 / SAY HELLO",
  titleLines: ["PREFER TO SPEAK", "WITH US."],
  description: {
    // Desktop and tablet copy; the mobile frame has a different sentence.
    default: "Get in touch using the contact details below.",
    mobile: "Got big ideas or just some early thoughts? We're all ears!",
  },
  emailLabel: "NEW PROJECTS & GENERAL ENQUIRIES",
  socialLabel: "FOLLOW THE STUDIO",
  // Profile URLs are not in Figma yet; links render as text until supplied.
  social: [{ label: "Instagram" }, { label: "Behance" }, { label: "LinkedIn" }] as { label: string; href?: string }[],
} as const;

export const enquiry = {
  eyebrow: "02 / START A PROJECT",
  title: "TELL US ABOUT YOUR PROJECT.",
  introLines: ["You bring the ambition.", "We’ll bring the ideas, the craft", "and the team to make it happen."],
  emailLabel: "PREFER EMAIL?",
  lead: "A little about you. A little about your idea.",
  fields: {
    name: { label: "Your name *", placeholder: "How should we call you?" },
    email: { label: "Work email *", placeholder: "you@company.com" },
    // Figma label reads "Company / organisationE" (typo).
    company: { label: "Company / organisation", placeholder: "Your company name" },
    website: { label: "Website (optional)", placeholder: "https://" },
    message: {
      label: "Tell us about your project *",
      placeholder: "The big idea, your goals, your timing — we’d love to hear it.",
    },
  },
  services: {
    label: "What can we help you with? *",
    hint: "Select all that apply.",
    // Desktop rows: four chips, then two.
    rows: [
      ["Branding", "Web design", "Development", "Motion"],
      ["Marketing", "Not sure yet"],
    ],
  },
  budget: {
    label: "Your estimated budget",
    options: ["Under ₹5k", "₹5k-₹15k", "₹15k-₹30k", "₹30k+", "Let’s Discuss"],
  },
  consent: "I agree to the privacy policy and to being contacted about my enquiry.",
  submit: "Send enquiry",
  reassurance: "No pressure. No hard sell. Just a good first conversation.",
} as const;

export const studio = {
  eyebrow: "03 / FIND THE STUDIO",
  title: "CLOSE IN SPIRIT. WHEREVER YOU ARE.",
  titleLines: ["CLOSE IN SPIRIT.", "WHEREVER YOU ARE."],
  descriptionLines: ["We work with ambitious people everywhere.", "Let’s start with a call, wherever you’re based."],
  addressLabel: "VISITING THE STUDIO",
  callback: { label: "Email us to get a callback", subject: "Callback request" },
  map: { title: "Map showing the IDEO Graphics studio in Kakkanad, Kochi" },
} as const;

export const faq = {
  eyebrow: "04 / A FEW ANSWERS",
  titleLines: ["GOOD", "QUESTIONS."],
  descriptionLines: ["Still have something on your mind?", "We’re happy to talk it through."],
  /*
   * Only the first answer exists in Figma. The other four are DRAFT copy
   * written for the build and must be approved or replaced before launch.
   */
  items: [
    {
      question: "What should I include in my project enquiry?",
      answer:
        "Tell us about your business or product, your target audience, the type of design support you need, and any existing references or materials. A project brief can also help us understand your requirements.",
    },
    {
      question: "Do I need a finished brief?",
      answer:
        "No. A few lines about what you want to achieve is enough to start. We’ll ask the right questions on our first call and help shape the brief with you.",
    },
    {
      question: "Can you help with just one part of a project?",
      answer:
        "Yes. We can take on a single piece, such as branding, UI/UX design or development, and work alongside your in-house team or other partners.",
    },
    {
      question: "How do you scope a project and its budget?",
      answer:
        "After a first conversation we map out goals, deliverables and timeline, then share a proposal with a clear scope and estimate before any work begins.",
    },
    {
      question: "Can we work together remotely?",
      answer:
        "Absolutely. We work with clients wherever they are, using video calls and shared tools, and you’re always welcome to visit the studio in Kochi.",
    },
  ],
} as const;

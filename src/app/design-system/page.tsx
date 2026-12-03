import type { Metadata } from "next";
import type { ReactNode } from "react";

import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/icons";
import { Button, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Design tokens",
  robots: { index: false, follow: false },
};

const colours = [
  { name: "action", value: "#D15C9C", className: "bg-pink-500" },
  { name: "neutral-900 (surface dark, text)", value: "#171717", className: "bg-neutral-900" },
  { name: "neutral-875 (body text)", value: "#1E1E1E", className: "bg-neutral-875" },
  { name: "neutral-600 (muted, borders)", value: "#5C5C5C", className: "bg-neutral-600" },
  { name: "neutral-200 (dividers)", value: "#E5E7EB", className: "bg-neutral-200" },
  { name: "lavender-50 (surface light)", value: "#F1F2FC", className: "bg-lavender-50" },
  { name: "neutral-50 (on action)", value: "#F7F7F5", className: "bg-neutral-50" },
  { name: "marquee-bg", value: "#0D0D0D", className: "bg-marquee-bg" },
];

const typeScale = [
  { token: "text-display", spec: "36 / 64 / 96, bold", sample: "From idea to experience." },
  { token: "text-cta", spec: "36 / 64 / 109, medium", sample: "Have an Idea in Mind?" },
  { token: "text-h2", spec: "36 / 48 / 64, medium", sample: "One creative partner." },
  { token: "text-h3", spec: "36 / 36 / 48, medium", sample: "Design" },
  { token: "text-2xl", spec: "22 / 32", sample: "User-centred interfaces for websites and apps." },
  { token: "text-xl", spec: "20 / 30", sample: "UI/UX design" },
  { token: "text-lg", spec: "18 / 28", sample: "+91 892 170 0822" },
  { token: "text-md", spec: "16 / 26", sample: "Body text and buttons" },
  { token: "text-sm", spec: "15 / 25", sample: "Supporting copy" },
  { token: "text-xs", spec: "14 / 24", sample: "WHAT WE DO" },
  { token: "text-2xs", spec: "12 / 22", sample: "Small label" },
];

const radii = [
  { token: "rounded-sm", px: 8 },
  { token: "rounded-md", px: 12 },
  { token: "rounded-lg", px: 16 },
  { token: "rounded-xl", px: 20 },
  { token: "rounded-2xl", px: 24 },
  { token: "rounded-pill", px: 999 },
];

const breakpoints = [
  { name: "base", min: "0", frame: "375 mobile" },
  { name: "sm", min: "480px", frame: "466 foldable closed" },
  { name: "md", min: "768px", frame: "768 tablet, 951 foldable open" },
  { name: "lg", min: "1024px", frame: "desktop layout starts" },
  { name: "xl", min: "1440px", frame: "content at max width" },
  { name: "2xl", min: "1920px", frame: "1920 design canvas" },
];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6 border-t border-border pt-8">
      <h2 className="text-xs font-medium text-fg-muted uppercase">{title}</h2>
      {children}
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <main id="main">
      <Section theme="dark">
        <p className="text-xs font-medium uppercase">IDEO Graphics design system</p>
        <h1 className="mt-4 text-h2 font-medium uppercase">Tokens and primitives</h1>
        <p className="mt-6 max-w-2xl text-xl text-fg-muted">
          Reference page for reviewing the foundation against Figma. Not indexed by search engines.
        </p>
      </Section>

      <Section theme="light" className="flex flex-col">
        <div className="flex flex-col gap-16">
          <Block title="Colour">
            <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {colours.map((c) => (
                <li key={c.name} className="flex flex-col gap-2">
                  <span className={`h-20 rounded-md border border-border ${c.className}`} />
                  <span className="text-sm font-medium">{c.name}</span>
                  <span className="text-xs text-fg-muted">{c.value}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Typography (Space Grotesk)">
            <ul className="flex flex-col gap-6">
              {typeScale.map((t) => (
                <li key={t.token} className="grid gap-2 md:grid-cols-[12rem_1fr] md:items-baseline">
                  <span className="text-xs text-fg-muted">
                    {t.token}
                    <br />
                    {t.spec}
                  </span>
                  <span
                    className={`${t.token} ${t.token === "text-display" ? "font-bold" : ["text-cta", "text-h2", "text-h3"].includes(t.token) ? "font-medium" : ""}`}
                  >
                    {t.sample}
                  </span>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Buttons">
            <div className="flex flex-wrap items-center gap-6">
              <Button href="#" size="lg">
                Start a Project
              </Button>
              <Button href="#" size="lg" variant="secondary">
                Explore Services
              </Button>
              <Button>Let’s talk</Button>
              <Button variant="secondary">Mail to Us</Button>
            </div>
          </Block>

          <Block title="Icons">
            <div className="flex gap-6">
              <ArrowUpRightIcon />
              <ChevronDownIcon />
              <ChevronLeftIcon />
              <ChevronRightIcon />
              <MenuIcon />
              <CloseIcon />
            </div>
          </Block>

          <Block title="Radii">
            <ul className="flex flex-wrap gap-6">
              {radii.map((r) => (
                <li key={r.token} className="flex flex-col items-center gap-2">
                  <span className={`size-20 bg-neutral-900 ${r.token}`} />
                  <span className="text-xs text-fg-muted">
                    {r.token} ({r.px}px)
                  </span>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Breakpoints">
            <table className="w-full text-left text-sm">
              <thead className="text-fg-muted">
                <tr>
                  <th className="py-2 font-medium">Name</th>
                  <th className="py-2 font-medium">Min width</th>
                  <th className="py-2 font-medium">Figma reference</th>
                </tr>
              </thead>
              <tbody>
                {breakpoints.map((b) => (
                  <tr key={b.name} className="border-t border-border">
                    <td className="py-2">{b.name}</td>
                    <td className="py-2">{b.min}</td>
                    <td className="py-2">{b.frame}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Block>
        </div>
      </Section>

      <div className="overflow-hidden border-y border-marquee-border bg-marquee-bg py-3" aria-hidden>
        <div className="flex w-max animate-marquee gap-11 text-md font-bold whitespace-nowrap text-marquee-text">
          {Array.from({ length: 2 }).flatMap((_, i) =>
            ["UI/UX DESIGN", "BRANDING STRATEGY", "DIGITAL MARKETING", "WEB DEVELOPMENT", "MOTION DESIGN"].map(
              (label) => (
                <span key={`${i}-${label}`} className="flex items-center gap-11">
                  {label}
                  <span className="size-1.5 rotate-45 bg-marquee-dot" />
                </span>
              ),
            ),
          )}
        </div>
      </div>
    </main>
  );
}

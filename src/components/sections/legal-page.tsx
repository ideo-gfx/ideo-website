import { DotRingField } from "@/components/ui";
import { Fragment } from "react";

import type { LegalDocument } from "@/types/content";

import { LegalToc } from "./legal-toc";

/*
 * Legal page layout, from Figma frame 997:14966 (Privacy Policy, 1920 only).
 * The Terms & Conditions frame (997:14902) uses the same structure.
 *
 * Desktop follows the frame: dark hero, then a lavender block with the
 * "On this page" list (320px) beside the copy (1020px), 100px apart.
 * Figma has no tablet or mobile frame for this page, so smaller screens
 * stack the list above the copy and reuse the type steps of the other pages.
 */
export function LegalPage({ document }: { document: LegalDocument }) {
  const { eyebrow, titleLines, subtitle, draft, sections } = document;
  return (
    <>
      <section
        data-theme="dark"
        aria-labelledby="legal-title"
        className="relative isolate overflow-clip bg-surface text-neutral-50"
      >
        <DotRingField />
        <div className="container-content flex flex-col gap-5 pt-30 pb-12 md:gap-7 md:pt-35 md:pb-20 lg:pt-[14.375rem] lg:pb-25">
          <p className="text-md whitespace-pre">{eyebrow}</p>
          <h1 id="legal-title" className="text-display font-bold">
            {titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="text-lg md:text-xl lg:text-title">{subtitle}</p>
        </div>
      </section>

      <div data-theme="light" className="bg-surface text-fg">
        {/* --toc-h starts as an estimate of the list's height (label 26 + 20 gap + 48 per item - 20)
            and LegalToc replaces it with the measured height once the page loads. */}
        <div
          className="container-content flex flex-col gap-10 py-12 md:py-20 lg:flex-row lg:items-start lg:gap-25 lg:py-25"
          style={{ "--toc-h": `${(26 + 48 * sections.length) / 16}rem` } as React.CSSProperties}
        >
          <LegalToc>
            <h2 id="on-this-page" className="text-md">
              ON THIS PAGE
            </h2>
            <ol className="flex flex-col gap-5 text-lg">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="whitespace-pre-wrap">
                    {sectionNumber(index)}
                    {"  "}
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </LegalToc>

          <div className="flex min-w-0 flex-col lg:max-w-[63.75rem] lg:flex-1">
            {draft && (
              <aside role="note" className="flex flex-col gap-3 bg-pink-50 p-5 md:p-7">
                <p className="text-md">{draft.label}</p>
                <p className="text-md md:text-xl">{draft.text}</p>
              </aside>
            )}

            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="flex scroll-mt-30 flex-col gap-4 border-neutral-900 py-8 not-first-of-type:border-t md:gap-5 md:py-10 lg:scroll-mt-35 lg:last-of-type:min-h-(--toc-h)"
              >
                <h2 id={`${section.id}-title`} className="text-title font-medium whitespace-pre-wrap md:text-h4">
                  {sectionNumber(index)}
                  {"  "}
                  {section.title}
                </h2>
                <div className="flex flex-col gap-[1.625rem] text-md md:gap-7 md:text-lg lg:gap-[2.125rem] lg:text-2xl lg:leading-[2.125rem]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>
                      {paragraph.split("\n").map((line, lineIndex) => (
                        <Fragment key={lineIndex}>
                          {lineIndex > 0 && <br />}
                          {linkEmails(line)}
                        </Fragment>
                      ))}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function sectionNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

const emailPattern = /([\w.+-]+@[\w-]+\.[\w.]+[a-z])/i;

/** Email addresses become mailto links; Figma shows them as plain text, so they keep the body style. */
function linkEmails(text: string) {
  return text.split(emailPattern).map((part, index) =>
    index % 2 === 1 ? (
      <a key={index} href={`mailto:${part}`}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}

import type { CaseStoryBlock } from "@/types/content";

type Props = CaseStoryBlock & {
  /** Position in the story, shown as "01", "02" … above the heading. */
  index: number;
};

/*
 * One narrative section of a case study (Project brief, Challenge, Approach,
 * Design process, Solution, Results). Widened on request (2026-12-09):
 * - Below 951px the label sits above the copy and the copy uses the full width.
 * - From 951px a narrow label column (220px at 951, 340px at 1920) stays in
 *   view while the section scrolls, and the copy takes the rest of the 1440px
 *   container (about 980px at 1920) instead of the 810px Figma column.
 * Paragraphs stop at 80 characters per line for readability.
 * Every section after the first opens with a thin rule so long stories stay
 * easy to scan (the first already sits under the disciplines rule).
 */
export function CaseStory({ index, title, paragraphs, points, steps }: Props) {
  const number = String(index).padStart(2, "0");
  const headingId = `case-story-${number}`;

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-(--case-story-col-gap) border-t border-neutral-700 pt-(--case-story-pt) first:border-t-0 first:pt-0 fold:flex-row fold:items-start"
    >
      <div className="flex flex-col gap-2 md:gap-3 fold:sticky fold:top-32 fold:w-(--case-story-aside) fold:shrink-0">
        <p aria-hidden className="text-sm tracking-[2px] text-neutral-350">
          {number}
        </p>
        <h2 id={headingId} className="text-(length:--case-h2-fs) leading-(--case-h2-lh) font-medium text-neutral-50">
          {title}
        </h2>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-(--case-para-gap) text-(length:--case-body-fs) leading-(--case-body-lh) text-neutral-350">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="max-w-[80ch]">
            {paragraph}
          </p>
        ))}

        {points && points.length > 0 && (
          <ul className="flex max-w-[80ch] flex-col gap-3 pt-2">
            {points.map((point) => (
              <li key={point} className="flex gap-4">
                <span aria-hidden className="mt-[0.85em] h-px w-4 shrink-0 bg-action" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        {steps && steps.length > 0 && (
          <ol className="grid gap-4 pt-2 md:grid-cols-2 md:gap-5">
            {steps.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-3 rounded-2xl border border-neutral-700 p-6 md:p-8">
                <span className="text-sm tracking-[2px] text-action">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-medium text-neutral-50">{step.title}</h3>
                <p className="text-md text-neutral-350">{step.text}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

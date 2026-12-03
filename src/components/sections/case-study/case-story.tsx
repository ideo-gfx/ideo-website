import type { CaseStoryBlock } from "@/types/content";

/*
 * "The brief" / "Our approach" / "The result" (527:31208). Heading above the
 * copy below 951px; from 951 the heading takes a left column (240px at 951,
 * 560px at 1920) and the copy fills the rest.
 */
export function CaseStory({ title, paragraphs }: CaseStoryBlock) {
  return (
    <section className="flex flex-col gap-(--case-block-gap) fold:flex-row fold:items-start">
      <h2 className="text-(length:--case-h2-fs) leading-(--case-h2-lh) font-medium text-neutral-50 fold:w-(--case-aside) fold:shrink-0">
        {title}
      </h2>
      <div className="min-w-0 flex-1 text-(length:--case-body-fs) leading-(--case-body-lh) text-neutral-350">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

import type { ServiceDetail } from "@/types/content";

const pad = (value: number) => String(value).padStart(2, "0");

/* "02 / OUR PROCESS" (529:17947): four white step cards, 1 / 2 / 4 per row. */
export function ProcessSteps({ eyebrow, titleLines, steps }: ServiceDetail["process"]) {
  return (
    <section
      data-theme="light"
      aria-labelledby="process-title"
      className="bg-surface py-12 text-fg md:py-16 lg:pt-25 lg:pb-28"
    >
      <div className="container-content flex flex-col gap-8 lg:gap-15">
        <div className="flex flex-col gap-8 lg:gap-[1.875rem]">
          <p className="text-xs lg:font-medium">{eyebrow}</p>
          <h2 id="process-title" className="text-[1.875rem]/[2.5rem] font-medium md:text-4xl lg:text-6xl">
            {titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-4 rounded-lg bg-white p-6 md:min-h-[18.125rem] lg:min-h-[22.875rem] lg:gap-0"
            >
              <span aria-hidden className="text-4xl font-medium md:text-5xl lg:text-6xl">
                {pad(index + 1)}
              </span>
              <h3 className="text-[1.5rem]/[2.125rem] font-medium lg:mt-[1.875rem] lg:text-[1.625rem]/[2.25rem]">
                {step.title}
              </h3>
              <p className="text-md lg:mt-5 lg:text-xl">{step.description}</p>
              <p className="mt-auto text-xs lg:pt-4.5 lg:text-2xs lg:font-medium">{step.outcome}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

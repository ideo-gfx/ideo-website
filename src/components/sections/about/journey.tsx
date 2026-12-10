import { DotRingField } from "@/components/ui";
import type { journey } from "@/content/about";

type JourneyProps = typeof journey;

/**
 * "Our journey" (993:27952): heading + paragraph (side by side on desktop),
 * then three process stages, each under a #404040 rule with a pink number.
 * Stacked below 768, three columns from 768.
 */
export function Journey({ titleLines, description, stages }: JourneyProps) {
  return (
    <section
      data-theme="dark"
      aria-labelledby="journey-title"
      className="relative isolate overflow-clip bg-neutral-900 py-(--about-section-y) text-neutral-50 lg:pt-[clamp(5rem,calc(5rem+22*(100vw-64rem)/896),6.375rem)] lg:pb-[clamp(5rem,calc(5rem+16*(100vw-64rem)/896),6rem)]"
    >
      <DotRingField />
      <div className="container-content flex flex-col gap-8 lg:gap-[5.5rem]">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
          <h2
            id="journey-title"
            className="text-about-display font-medium lg:flex-1 lg:leading-[clamp(3.625rem,calc(3.625rem+30*(100vw-64rem)/896),5.5rem)]"
          >
            {titleLines.map((line, i) => (
              <span key={line} className="lg:block">
                {i > 0 && " "}
                {line}
              </span>
            ))}
          </h2>
          <p className="text-about-lead text-neutral-350 lg:w-[41.67%]">{description}</p>
        </div>

        <ol className="flex flex-col gap-8 md:flex-row lg:gap-[4.17%]">
          {stages.map((stage, index) => (
            <li key={stage.label} className="flex flex-col md:flex-1 lg:min-h-[28.1875rem]">
              <span aria-hidden className="h-px bg-neutral-700" />
              <span className="mt-5 text-5xl font-medium text-pink-400 lg:mt-[6.656rem] lg:text-[5rem] lg:leading-[5.625rem]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-5 text-xs font-medium text-neutral-350 lg:mt-[2.4375rem]">{stage.label}</p>
              <h3 className="mt-3 text-title font-medium md:mt-5 lg:mt-3 lg:text-3xl lg:font-bold">{stage.title}</h3>
              <p className="mt-5 text-md text-neutral-350 md:mt-4 fold:mt-5 lg:mt-6 lg:max-w-[95.5%] lg:text-xl lg:font-medium">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

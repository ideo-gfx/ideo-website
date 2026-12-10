import { DotRingField } from "@/components/ui";
import type { aboutStudio } from "@/content/about";

type AboutStudioProps = typeof aboutStudio;

/**
 * "About the studio" (993:27920): heading + paragraph (two columns from 951),
 * then three numbered principles separated by #404040 rules. Desktop lays each
 * principle out as number / title / description columns (100 / 550 / 570 of 1440).
 */
export function AboutStudio({ title, description, principles }: AboutStudioProps) {
  return (
    <section
      id="about-the-studio"
      data-theme="dark"
      aria-labelledby="about-studio-title"
      className="relative isolate overflow-clip bg-neutral-900 py-(--about-section-y) text-neutral-50"
    >
      <DotRingField />
      <div className="container-content flex flex-col gap-8 lg:gap-12">
        <div className="flex flex-col gap-8 fold:flex-row lg:justify-between">
          <h2 id="about-studio-title" className="text-about-display font-medium fold:flex-1 lg:w-[52.78%] lg:flex-none">
            {title}
          </h2>
          <p className="text-about-lead fold:flex-1 lg:w-[41.67%] lg:flex-none">{description}</p>
        </div>

        <ol className="flex flex-col gap-6 lg:gap-16">
          {principles.map((principle, index) => (
            <li key={principle.title} className="flex flex-col gap-6">
              <span aria-hidden className="h-px bg-neutral-700" />
              <div className="flex flex-col gap-3 md:flex-row md:gap-6 lg:grid lg:grid-cols-[6.94%_38.19%_39.58%] lg:gap-x-[6.94%]">
                <span className="text-sm font-medium text-neutral-350 md:w-12 md:shrink-0 lg:w-auto lg:text-md">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-3 lg:contents">
                  <h3 className="text-title font-medium lg:text-4xl lg:font-bold">{principle.title}</h3>
                  <p className="text-md text-neutral-350 lg:text-xl lg:font-medium">{principle.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

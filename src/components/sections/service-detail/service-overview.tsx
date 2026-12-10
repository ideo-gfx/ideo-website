import { DotRingField } from "@/components/ui";
import Image from "next/image";

import type { ServiceDetail } from "@/types/content";

const pad = (value: number) => String(value).padStart(2, "0");

/*
 * "01 / SERVICE DETAIL" (529:17922): heading and intro on the left, numbered
 * scope list on the right (stacked below 1024px), then a featured project.
 */
export function ServiceOverview({ eyebrow, titleLines, paragraphs, scope, project }: ServiceDetail["overview"]) {
  return (
    <section
      data-theme="dark"
      aria-labelledby="service-overview-title"
      className="relative isolate overflow-clip bg-surface py-12 text-fg md:py-16 lg:pt-26 lg:pb-[4.875rem]"
    >
      <DotRingField />
      <div className="container-content flex flex-col gap-8 lg:gap-[6.75rem]">
        <div className="flex flex-col gap-8 lg:gap-3.5">
          <p className="text-xs lg:font-medium">{eyebrow}</p>
          <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-20">
            <div className="flex flex-col gap-6 lg:w-[51.39%] lg:gap-[3.375rem] lg:pt-6">
              <h2 id="service-overview-title" className="text-[1.875rem]/[2.5rem] font-medium md:text-4xl lg:text-6xl">
                {titleLines.map((line) => (
                  <span key={line} className="md:block">
                    {line}{" "}
                  </span>
                ))}
              </h2>
              <div className="flex flex-col gap-6 text-md md:text-lg lg:max-w-170 lg:gap-[3.25rem] lg:text-[1.5rem]/[2.125rem]">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <ol className="flex flex-col gap-6 lg:w-[43.0556%] lg:shrink-0 lg:gap-4">
              {scope.map((item, index) => (
                <li
                  key={item.title}
                  className="flex gap-4 border-b border-neutral-700/20 pb-6 lg:gap-5 lg:border-white/20"
                >
                  <span aria-hidden className="w-6 shrink-0 text-xs lg:mt-1.5 lg:w-12 lg:font-medium">
                    {pad(index + 1)}
                  </span>
                  <div className="flex min-w-0 flex-col gap-3 lg:gap-3.5">
                    <h3 className="text-[1.5rem]/[2.125rem] font-medium lg:text-[1.875rem]/[2.5rem]">{item.title}</h3>
                    <p className="text-md lg:text-xl">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <figure className="flex flex-col gap-4 lg:gap-7">
          <div className="relative aspect-[1440/560] overflow-hidden rounded-lg">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 1520px) 1440px, 100vw"
              className="object-cover"
            />
          </div>
          {project.caption ? <figcaption className="text-xs lg:font-medium">{project.caption}</figcaption> : null}
        </figure>
      </div>
    </section>
  );
}

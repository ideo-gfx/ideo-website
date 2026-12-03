import Image from "next/image";
import Link from "next/link";

import type { selectedWork } from "@/content/about";

type SelectedWorkProps = typeof selectedWork;

/**
 * "Recognition" (993:27985): heading + paragraph, then two project cards
 * (Project card 173:11130). Figma states: hover zooms the artwork to 102.5%
 * over 220ms; pressed dims the image to 88% and zooms to 101.2% over 100ms.
 */
export function SelectedWork({ titleLines, description, projects }: SelectedWorkProps) {
  return (
    <section
      data-theme="light"
      aria-labelledby="selected-work-title"
      className="bg-surface py-(--about-section-y) text-fg"
    >
      <div className="container-content flex flex-col gap-8 lg:gap-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
          <h2 id="selected-work-title" className="text-about-h2 font-medium lg:flex-1">
            {titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="text-about-lead text-neutral-600 lg:w-[41.67%]">{description}</p>
        </div>

        <ul className="flex flex-col gap-8 md:flex-row">
          {projects.map((project, index) => (
            <li key={`${project.title}-${index}`} className="md:flex-1">
              <Link href={project.href} className="group/card flex flex-col gap-3 lg:gap-6">
                <div className="relative aspect-[327/163] overflow-hidden rounded-lg transition-opacity duration-100 group-active/card:opacity-88 fold:aspect-[420/209] lg:aspect-[704/576] lg:rounded-2xl">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-220 ease-(--ease-in-out) group-hover/card:scale-[1.025] group-active/card:scale-[1.012] group-active/card:duration-100"
                  />
                </div>
                <div className="flex flex-col gap-0.5 md:gap-3 fold:gap-0.5 lg:gap-1">
                  <h3 className="text-title font-medium lg:text-3xl lg:font-bold">{project.title}</h3>
                  <p className="text-md text-neutral-600 lg:text-xs">{project.tags}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

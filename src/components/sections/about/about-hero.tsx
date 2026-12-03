import Image from "next/image";

import type { aboutHero } from "@/content/about";

type AboutHeroProps = typeof aboutHero;

/* Image frames at 1920: 704 x 460 and 716 x 460 (same height, so widths follow the ratios). */
const FRAMES = ["704 / 460", "716 / 460"] as const;
const GROW = ["md:flex-[704]", "md:flex-[716]"] as const;

/**
 * About us Hero (993:27901). Title, tagline + intro (stacked < 951, two
 * columns from 951), two studio images (stacked < 768) and a signature line.
 */
export function AboutHero({ titleLines, tagline, intro, images, signature, scrollCue }: AboutHeroProps) {
  return (
    <section data-theme="light" className="bg-surface text-fg">
      <div className="container-content flex flex-col gap-(--about-hero-gap) pt-(--about-hero-pt) pb-10">
        <h1 className="text-about-h1 font-bold">
          {titleLines.map((line, index) => (
            <span key={line}>
              {index > 0 && " "}
              <span className="lg:block">{line}</span>
            </span>
          ))}
        </h1>

        <div className="flex flex-col gap-6 text-about-intro fold:flex-row lg:justify-between">
          <p className="md:w-83 md:max-w-full fold:w-auto fold:flex-1 lg:w-150 lg:flex-none">{tagline}</p>
          <p className="fold:flex-1 lg:w-150 lg:flex-none">{intro}</p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-6 md:flex-row lg:gap-5">
            {images.map((image, index) => (
              <div
                key={image.src}
                className={`relative overflow-hidden rounded-lg ${GROW[index]}`}
                style={{ aspectRatio: FRAMES[index] }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  preload={index === 0}
                  sizes="(min-width: 1920px) 716px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 font-medium lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <p className="text-sm text-neutral-600 sm:text-xs">{signature}</p>
            <a href={scrollCue.href} className="text-sm whitespace-nowrap lg:text-xs">
              {scrollCue.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

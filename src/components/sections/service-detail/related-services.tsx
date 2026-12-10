import { DotRingField } from "@/components/ui";
import Image from "next/image";
import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons";
import type { ServiceDetail } from "@/types/content";

/*
 * "03 / OTHER OFFERINGS" (529:17970): heading with a side note, then three
 * service cards (stacked on mobile, three across from 768px). On hover or
 * keyboard focus the label turns bold and the arrow turns to point right,
 * like the Services page rows.
 */
export function RelatedServices({ eyebrow, titleLines, description, services }: ServiceDetail["related"]) {
  return (
    <section
      data-theme="dark"
      aria-labelledby="related-title"
      className="relative isolate overflow-clip bg-surface py-12 text-fg md:py-16 lg:pt-25 lg:pb-30"
    >
      <DotRingField />
      <div className="container-content flex flex-col gap-8 lg:gap-[2.375rem]">
        <div className="flex flex-col gap-8 lg:gap-[1.875rem]">
          <p className="text-xs lg:font-medium">{eyebrow}</p>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
            <h2 id="related-title" className="text-[1.875rem]/[2.5rem] font-medium md:text-4xl lg:text-6xl">
              {titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="text-md md:text-lg lg:w-[26.875rem] lg:shrink-0 lg:pt-8.5 lg:text-xl">{description}</p>
          </div>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <li key={service.title} className="flex">
              <Link
                href={service.href}
                className="group flex w-full flex-col gap-4 rounded-xl bg-lavender-50 p-4 text-neutral-900 lg:min-h-130 lg:gap-0 lg:p-6 lg:pb-3.5"
              >
                <div className="relative aspect-[295/156] shrink-0 overflow-hidden rounded-md md:aspect-auto md:h-24 lg:h-55">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="text-[1.5rem]/[2.125rem] font-medium lg:mt-6 lg:text-[2rem]/[2.625rem]">
                  {service.title}
                </h3>
                <p className="text-md md:min-h-[8.125rem] md:flex-1 lg:mt-4 lg:min-h-0 lg:text-xl">
                  {service.description}
                </p>
                <span className="flex items-center gap-3 border-t border-neutral-350/20 pt-4 lg:mt-auto lg:border-neutral-875/20 lg:pt-4.5">
                  <span className="min-w-0 flex-1 text-md group-hover:font-bold group-focus-visible:font-bold lg:text-lg lg:font-medium">
                    {service.linkLabel}
                  </span>
                  <ArrowUpRightIcon className="shrink-0 transition-transform duration-(--duration-slow) ease-standard group-hover:rotate-45 group-focus-visible:rotate-45" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

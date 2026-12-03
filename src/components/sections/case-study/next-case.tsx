import Image from "next/image";
import Link from "next/link";

import { ChevronRightIcon } from "@/components/icons";
import { Tag } from "@/components/ui";
import type { ProjectTeaser } from "@/content/projects";

type Props = { project: ProjectTeaser; allCasesHref: string };

/*
 * Next project band (527:31222). Photo with a 52% #171717 overlay.
 * Below 951: one column, arrow last. 951 to 1919: heading block with the
 * arrow on the right. 1920 frame: 680px tall with the absolute positions
 * from Figma (ALL CASES at 110px, NEXT CASE at 244px, arrow at 970px).
 */
export function NextCase({ project, allCasesHref }: Props) {
  const href = `/work/${project.slug}`;

  return (
    <section
      aria-labelledby="next-case-title"
      className="relative isolate overflow-hidden bg-neutral-900 text-neutral-50"
    >
      <Image src={project.image.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-neutral-900/52" />

      <div className="relative container-content flex flex-col gap-6 py-12 md:py-16 2xl:h-[42.5rem] 2xl:py-0">
        <Link
          href={allCasesHref}
          className="relative z-10 flex items-center gap-1 self-start text-md font-medium 2xl:absolute 2xl:top-[6.875rem] 2xl:left-[calc(var(--gutter)+82.5rem)]"
        >
          ALL CASES
          <ChevronRightIcon size={12} strokeWidth={2} />
        </Link>

        <div className="flex flex-col gap-6 2xl:absolute 2xl:inset-x-(--gutter) 2xl:top-[15.25rem] 2xl:gap-0">
          <p className="text-sm 2xl:leading-[1.3125rem] 2xl:tracking-[3px]">NEXT CASE</p>

          <div className="flex flex-col gap-6 fold:flex-row fold:items-center 2xl:mt-[1.8125rem] 2xl:block">
            <div className="flex min-w-0 flex-1 flex-col gap-6 2xl:gap-0">
              <h2
                id="next-case-title"
                className="text-4xl font-medium md:text-6xl 2xl:text-[6.25rem] 2xl:leading-[6.875rem] 2xl:font-bold 2xl:tracking-[-5px]"
              >
                <Link href={href} className="after:absolute after:inset-0">
                  {project.title}
                </Link>
              </h2>
              <ul aria-label="Services" className="flex flex-wrap gap-2 2xl:mt-[1.625rem] 2xl:gap-2.5">
                {project.services.map((service) => (
                  <Tag key={service}>{service}</Tag>
                ))}
              </ul>
              <p className="text-sm 2xl:mt-[2.375rem] 2xl:leading-[1.3125rem] 2xl:tracking-[2px]">
                {project.client} · {project.year}
              </p>
            </div>

            <span
              aria-hidden
              className="self-start text-4xl text-action md:text-5xl fold:self-auto 2xl:absolute 2xl:top-[2.4375rem] 2xl:left-[60.625rem] 2xl:text-[7rem] 2xl:leading-normal"
            >
              →
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

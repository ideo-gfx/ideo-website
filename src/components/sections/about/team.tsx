import Image from "next/image";

import { Button } from "@/components/ui";
import type { team } from "@/content/about";
import { siteConfig } from "@/config/site";

type TeamProps = typeof team;

/**
 * Team (993:27996, component 374:6192). Desktop: two portrait cards with the
 * name over a blurred shadow, plus the "Explore careers" card, three across.
 * Tablet and mobile frames put the name under a square-cornered portrait and
 * the careers card below the portraits.
 */
export function Team({ titleLines, descriptionLines, members, careers }: TeamProps) {
  return (
    <section
      data-theme="dark"
      aria-labelledby="team-title"
      className="bg-neutral-900 py-(--about-section-y) text-neutral-50 lg:py-[4.8125rem]"
    >
      <div className="container-content flex flex-col gap-8 lg:gap-15">
        <div className="flex flex-col gap-8 lg:gap-5">
          <h2 id="team-title" className="text-about-h2 font-medium">
            {titleLines.map((line, index) => (
              <span key={line}>
                {index > 0 && " "}
                <span className="lg:block">{line}</span>
              </span>
            ))}
          </h2>
          <p className="text-about-lead text-neutral-350">
            {descriptionLines.map((line, index) => (
              <span key={line}>
                {index > 0 && " "}
                <span className="lg:block">{line}</span>
              </span>
            ))}
          </p>
        </div>

        <ul className="grid gap-y-6 md:grid-cols-2 md:gap-x-6 lg:grid-cols-3 lg:gap-x-[1.46%]">
          {members.map((member, index) => (
            <li
              key={`${member.name}-${index}`}
              className="flex flex-col gap-4 lg:relative lg:aspect-[466/496] lg:overflow-hidden lg:rounded-[1.875rem] lg:bg-team-bg"
            >
              <div className="relative aspect-[327/348] overflow-hidden md:aspect-[332/353] lg:absolute lg:inset-y-0 lg:-left-[7.5%] lg:aspect-auto lg:w-[115%]">
                <Image
                  src={member.image.src}
                  alt={member.image.alt}
                  fill
                  sizes="(min-width: 1024px) 35vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: member.focus }}
                />
              </div>
              {/* Figma: black ellipse 547 x 115 with a 50px layer blur behind the name */}
              <span
                aria-hidden
                className="absolute top-[85%] -left-[9.87%] hidden h-[23.2%] w-[117.4%] rounded-[50%] bg-black blur-[25px] lg:block"
              />
              <div className="flex flex-col gap-(--about-portrait-text-gap) lg:absolute lg:bottom-5 lg:left-7.5 lg:gap-0">
                <p className="text-title font-medium lg:text-xl">{member.name}</p>
                <p className="text-md text-neutral-350">{member.role}</p>
              </div>
            </li>
          ))}

          <li className="mt-2 flex flex-col gap-6 bg-surface-card p-6 text-neutral-50 md:col-span-2 lg:col-span-1 lg:mt-0 lg:justify-center lg:gap-[3.125rem] lg:rounded-[1.25rem]">
            <div className="flex flex-col gap-6 lg:max-w-[21.4375rem] lg:gap-[1.4375rem]">
              <p className="text-sm font-medium lg:text-2xs lg:font-regular">{careers.eyebrow}</p>
              <div className="flex flex-col gap-6 lg:gap-[0.6875rem]">
                <h3 className="text-title font-regular lg:text-h4">{careers.title}</h3>
                <p className="text-md lg:text-xs">{careers.description}</p>
              </div>
            </div>
            <div className="lg:h-[4.9375rem]">
              <Button href={`mailto:${siteConfig.contact.email}`} size="lg" className="w-[7.875rem] font-bold">
                {careers.action.label}
              </Button>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

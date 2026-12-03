import Link from "next/link";

import { ArtDirectedImage, Button } from "@/components/ui";

type Action = { label: string; href: string };
type Source = { src: string; width: number; height: number };

type PageHeroProps = {
  titleLines: readonly string[];
  introLines: readonly string[];
  primaryAction: Action;
  secondaryAction?: Action;
  /** Trail above the title below 1024px (service detail pages). */
  breadcrumb?: readonly { label: string; href?: string }[];
  image: { desktop: Source; tablet: Source; alt: string };
  tagline: string;
};

/*
 * Services Hero (852:56894). Desktop: copy and image side by side (the image
 * fills the remaining width), tagline under the row. Tablet and mobile: stacked, tagline under the image.
 */
export function PageHero({
  titleLines,
  introLines,
  primaryAction,
  secondaryAction,
  breadcrumb,
  image,
  tagline,
}: PageHeroProps) {
  return (
    <section data-theme="light" className="bg-surface text-fg">
      <div className="container-content flex flex-col pt-30 pb-10 md:pt-35 lg:pt-40">
        {/* Desktop: the copy keeps its natural width (at most 45%, so long titles such as
            "USER-CENTERED" wrap and every hero image stays about the same size) and the image takes all remaining space
            (requested 2026-12-02 to make the image more prominent; Figma splits 820 / 580). */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-10">
          <div className="flex flex-col gap-6 lg:max-w-[45%] lg:shrink-0 lg:gap-16">
            <div className="flex flex-col gap-6 lg:gap-10">
              {breadcrumb && (
                <nav aria-label="Breadcrumb" className="lg:hidden">
                  <ol className="flex flex-wrap text-xs">
                    {breadcrumb.map((crumb, index) => (
                      <li key={crumb.label}>
                        {index > 0 && <span aria-hidden>&nbsp;/&nbsp;</span>}
                        {crumb.href ? (
                          <Link href={crumb.href}>{crumb.label}</Link>
                        ) : (
                          <span aria-current="page">{crumb.label}</span>
                        )}
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <h1 className="text-display font-bold">
                {titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
              <p className="text-md text-fg-body">
                {introLines.map((line) => (
                  <span key={line} className="md:block">
                    {line}{" "}
                  </span>
                ))}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:gap-6">
              <Button href={primaryAction.href} size="lg">
                {primaryAction.label}
              </Button>
              {secondaryAction && (
                <Button href={secondaryAction.href} size="lg" variant="secondary">
                  {secondaryAction.label}
                </Button>
              )}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4 lg:flex-1">
            <div className="h-[17.625rem] overflow-hidden rounded-lg md:h-[37.0625rem] lg:aspect-[688/594] lg:h-auto lg:max-h-[calc(100svh-12.5rem)] lg:w-full">
              <ArtDirectedImage
                alt={image.alt}
                large={image.tablet}
                small={image.tablet}
                sizes="(min-width: 1024px) 55vw, 100vw"
                preload
              />
            </div>
            <p className="text-2xs font-medium text-fg-body lg:hidden">{tagline}</p>
          </div>
        </div>
        {/* Desktop tagline: Figma colours it #F7F7F5, invisible on this surface, so it uses the tablet colour. */}
        <p className="mt-4 hidden text-xs font-medium text-fg-body lg:block">{tagline}</p>
      </div>
    </section>
  );
}

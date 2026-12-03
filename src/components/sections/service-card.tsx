import { ArtDirectedImage, LinkRow } from "@/components/ui";
import type { ServiceCategory } from "@/types/content";

const pad = (value: number) => String(value).padStart(2, "0");

/*
 * Service card (Design / Build / Branding / Marketing service). Desktop: image
 * and details side by side in a 740px card. Tablet and mobile: a 210px image
 * crop above the details.
 */
export function ServiceCard({ category }: { category: ServiceCategory }) {
  const { title, order, description, image, imageWide, items } = category;

  return (
    <article
      id={category.slug}
      data-theme="light"
      className="scroll-mt-30 rounded-2xl bg-surface p-6 text-fg-body lg:h-[46.25rem]"
      aria-labelledby={`service-${category.slug}`}
    >
      <div className="flex flex-col gap-4 md:gap-8 lg:h-full lg:flex-row lg:gap-6">
        <div className="h-[13.125rem] overflow-hidden rounded-md lg:h-full lg:flex-1">
          <ArtDirectedImage alt={image.alt} large={image} small={imageWide} sizes="(min-width: 1024px) 45vw, 100vw" />
        </div>

        <div className="flex min-w-0 flex-col gap-4 md:gap-8 lg:flex-1">
          <p className="flex justify-between gap-4 text-xs font-medium">
            <span>
              {pad(order)} / {title.toUpperCase()}
            </span>
            <span>{pad(items.length)} SERVICES</span>
          </p>
          <div className="flex flex-col gap-4">
            <h3 id={`service-${category.slug}`} className="text-4xl font-bold uppercase lg:text-5xl lg:font-medium">
              {title}
            </h3>
            <p className="text-2xl">{description}</p>
          </div>
          <ul className="flex flex-col lg:flex-1 lg:overflow-hidden">
            {items.map((service) => (
              <li key={service.slug}>
                <LinkRow href={service.href} label={service.title} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

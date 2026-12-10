import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";
import type { WorkCard as WorkCardData } from "@/types/content";

type WorkCardProps = WorkCardData & {
  sizes: string;
  className?: string;
};

/**
 * Project card on the Work listing. Size, radius and type come from the
 * `--work-*` variables set by the layout around it (src/styles/tokens.css).
 *
 * The title and tags are always visible (user request 2026-12-10; Figma's
 * 1920 card only showed them on hover). On hover the image zooms in slightly
 * inside its rounded frame. Touch screens have no hover, so no zoom there.
 */
export function WorkCard({ title, meta, image, href, sizes, className }: WorkCardProps) {
  const { crop } = image;

  return (
    <Link href={href} className={cn("group/work flex w-(--work-card-w) flex-col gap-(--work-label-gap)", className)}>
      <div className="relative h-(--work-img-h) w-(--work-img-w) overflow-hidden rounded-(--work-img-r)">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          className={cn(
            "absolute max-w-none",
            !crop && "size-full object-cover",
            "transition-transform duration-700 ease-(--ease-out-expo) motion-reduce:transition-none can-hover:group-hover/work:scale-105",
          )}
          style={
            crop && {
              width: `${crop.width}%`,
              height: `${crop.height}%`,
              left: `${crop.left}%`,
              top: `${crop.top}%`,
            }
          }
        />
      </div>
      <div
        className="flex items-center gap-[0.1756rem] text-neutral-50" /* 2.81 (1920) / 2.271 (small): sub-pixel, same visually */
      >
        <h2 className="min-w-0 flex-1 text-(length:--work-title-fs)/(--work-title-lh) font-bold">{title}</h2>
        <p className="shrink-0 text-(length:--work-meta-fs)/(--work-meta-lh) whitespace-nowrap text-neutral-350">
          {meta}
        </p>
      </div>
    </Link>
  );
}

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
 * The title and tags fade in on hover or keyboard focus (Figma Default ->
 * Variant2, 300ms ease-in-out), and the image zooms in slightly inside its
 * rounded frame (user request 2026-12-10). Touch screens have no hover, so
 * the labels stay visible there and there is no zoom.
 */
export function WorkCard({ title, meta, image, href, sizes, className }: WorkCardProps) {
  const { crop, position } = image;

  return (
    <Link
      href={href}
      className={cn(
        "group/work flex w-(--work-card-w) flex-col gap-(--work-label-gap) can-hover:cursor-none",
        className,
      )}
    >
      <div className="relative h-(--work-img-h) w-(--work-img-w) overflow-hidden rounded-(--work-img-r)">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          className={cn(
            "absolute max-w-none",
            !crop && "size-full",
            "object-cover",
            "transition-transform duration-700 ease-(--ease-out-expo) motion-reduce:transition-none can-hover:group-hover/work:scale-105",
          )}
          style={
            position
              ? { objectPosition: position }
              : crop && {
                  width: `${crop.width}%`,
                  height: `${crop.height}%`,
                  left: `${crop.left}%`,
                  top: `${crop.top}%`,
                }
          }
        />
      </div>
      <div
        className={cn(
          "flex items-center gap-[0.1756rem] text-neutral-50" /* 2.81 (1920) / 2.271 (small): sub-pixel, same visually */,
          "transition-opacity duration-300 ease-(--ease-in-out) motion-reduce:transition-none can-hover:opacity-0 can-hover:group-hover/work:opacity-100 can-hover:group-focus-visible/work:opacity-100",
        )}
      >
        <h2 className="min-w-0 flex-1 text-(length:--work-title-fs)/(--work-title-lh) font-bold">{title}</h2>
        <p className="shrink-0 text-(length:--work-meta-fs)/(--work-meta-lh) whitespace-nowrap text-neutral-350">
          {meta}
        </p>
      </div>
    </Link>
  );
}

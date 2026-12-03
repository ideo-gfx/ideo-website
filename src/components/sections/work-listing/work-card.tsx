import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";
import type { WorkCard as WorkCardData } from "@/types/content";

type WorkCardProps = WorkCardData & {
  /**
   * `reveal`: the 1920 "Projects-Card" (375:7173). Its label row is at
   * opacity 0 and fades in on hover (Default -> Variant2, Smart Animate 300ms
   * ease-in-out). Touch screens keep it visible.
   * Without it: "Projects-Card small" (398:11235) as placed on the smaller
   * frames, label always visible.
   */
  reveal?: boolean;
  /** Motion preview (audit section 8, B2): the image zooms in slightly on hover. */
  zoom?: boolean;
  sizes: string;
  className?: string;
};

/**
 * Project card on the Work listing. Size, radius and type come from the
 * `--work-*` variables set by the layout around it (src/styles/tokens.css).
 */
export function WorkCard({ title, meta, image, href, reveal = false, zoom = false, sizes, className }: WorkCardProps) {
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
            zoom &&
              "transition-transform duration-700 ease-(--ease-out-expo) group-hover/work:scale-105 motion-reduce:transition-none",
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
        className={cn(
          "flex items-center gap-[0.1756rem] text-neutral-50" /* 2.81 (1920) / 2.271 (small): sub-pixel, same visually */,
          reveal &&
            "transition-opacity duration-300 ease-(--ease-in-out) group-hover/work:opacity-100 group-focus-visible/work:opacity-100 motion-reduce:transition-none can-hover:opacity-0",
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

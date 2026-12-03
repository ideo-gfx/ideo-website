import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";

/**
 * IDEO Graphics logo (white wordmark, for dark backgrounds).
 * TODO: replace the 1x PNG exported from Figma (838:48631) with the master
 * SVG once supplied; the Figma logo is built from raster layers.
 */
export function Logo({
  className,
  imageClassName = "h-10 md:h-14",
  preload = false,
}: {
  className?: string;
  /** Height classes; Figma uses 40 (mobile), 52 (tablet) and 56px (desktop). */
  imageClassName?: string;
  preload?: boolean;
}) {
  return (
    <Link href="/" aria-label="IDEO Graphics, home" className={cn("inline-flex shrink-0", className)}>
      <Image
        src="/brand/ideo-logo-white.png"
        alt="IDEO Graphics"
        width={158}
        height={56}
        preload={preload}
        className={cn("w-auto", imageClassName)}
      />
    </Link>
  );
}

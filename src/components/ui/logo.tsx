import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";

/**
 * IDEO Graphics logo (white wordmark, for dark backgrounds).
 * SVG exported from Figma (838:48631): vector wordmark and vector clip shapes;
 * the mark's gradient fills are embedded high-res images (as in Figma).
 * Full-quality master + 4000px PNG are in project files /brand.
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
    <Link href="/" aria-label="IDEO Graphics, home" className={cn("relative inline-flex shrink-0", className)}>
      <Image
        src="/brand/ideo-logo-white.svg"
        alt="IDEO Graphics"
        width={158}
        height={56}
        preload={preload}
        unoptimized
        className={cn("logo-light w-auto", imageClassName)}
      />
      {/* Dark wordmark, shown by CSS in the navbar's light resting state */}
      <Image
        src="/brand/ideo-logo-dark.svg"
        alt=""
        aria-hidden
        width={158}
        height={56}
        unoptimized
        className={cn("logo-dark pointer-events-none absolute top-0 left-0 w-auto opacity-0", imageClassName)}
      />
    </Link>
  );
}

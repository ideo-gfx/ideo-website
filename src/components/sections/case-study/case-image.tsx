import Image from "next/image";

import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types/content";

type Props = {
  image: ImageAsset;
  /** Frame aspect ratio from Figma (width / height); the photo is cropped to fill it. */
  aspect: string;
  radius: "case" | "3xl";
  preload?: boolean;
};

/** Full-width case study image: identity (26px radius) or campaign (32px radius). */
export function CaseImage({ image, aspect, radius, preload }: Props) {
  return (
    <div
      className={cn("relative overflow-hidden", radius === "case" ? "rounded-case" : "rounded-3xl")}
      style={{ aspectRatio: aspect }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 1920px) 1440px, calc(100vw - 48px)"
        className="object-cover"
        preload={preload}
      />
    </div>
  );
}

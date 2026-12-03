import { getImageProps } from "next/image";

import { cn } from "@/lib/cn";

type Source = { src: string; width: number; height: number };

type Props = {
  alt: string;
  /** Image used from `media` up (desktop crop). */
  large: Source;
  /** Image used below `media` (tablet and mobile crop). */
  small: Source;
  /** Media query for the large image. Defaults to the `lg` breakpoint. */
  media?: string;
  sizes: string;
  preload?: boolean;
  className?: string;
};

/**
 * Figma uses different crops of the same picture per breakpoint (e.g. a
 * 684 x 692 card image on desktop and a 640 x 210 one on tablet). This renders
 * both through the Next.js image optimiser inside one <picture>.
 */
export function ArtDirectedImage({
  alt,
  large,
  small,
  media = "(min-width: 64rem)",
  sizes,
  preload,
  className,
}: Props) {
  const common = { alt, sizes };
  const loading = preload ? ({ loading: "eager", fetchPriority: "high" } as const) : {};
  const {
    props: { srcSet: largeSrcSet },
  } = getImageProps({ ...common, ...large, ...loading });
  const { props: rest } = getImageProps({ ...common, ...small, ...loading });

  return (
    <picture>
      <source media={media} srcSet={largeSrcSet} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...rest} className={cn("size-full object-cover", className)} />
    </picture>
  );
}

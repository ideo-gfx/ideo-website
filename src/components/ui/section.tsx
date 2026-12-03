import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

import { Container } from "./container";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  /** Swaps surface and text colours. Light = #F1F2FC, dark = #171717. */
  theme?: "light" | "dark";
  /** Applies the standard vertical padding (48 / 80 / 120px). */
  padded?: boolean;
  /** Wraps children in the 1440px container. */
  contained?: boolean;
};

export function Section({
  theme = "light",
  padded = true,
  contained = true,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section data-theme={theme} className={cn("bg-surface text-fg", padded && "py-section", className)} {...props}>
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}

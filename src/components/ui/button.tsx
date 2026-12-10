import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline";
type Size = "sm" | "md" | "lg";

/*
 * Matches the pill `btn` on the final Figma pages (side padding is larger than
 * Figma's 12px: 16/20/24px by size, approved by the person 2026-12-10), which defines no hover,
 * pressed or disabled variants, so none are added. The Design System page's
 * older button style (12px radius, #BC4989) is not used.
 */
const base =
  "relative inline-flex shrink-0 items-center justify-center gap-2.5 rounded-pill text-md font-medium whitespace-nowrap " +
  "transition-colors duration-(--duration-base) ease-standard disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  // Figma btn / primary: Action/primary fill, off-white label
  primary: "bg-action text-on-action",
  // Figma btn / secondary: 1px #5C5C5C border, dark label
  secondary: "border border-border-strong text-fg",
  // Figma btn / outline (mobile menu "Email Us"): pink border and label
  outline: "border border-action text-action",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-4 py-0.5", // 32px: mobile navbar
  md: "h-10 px-5 py-2", // 40px: navbar, CTA
  lg: "h-12 px-6 py-3", // 48px: hero
};

type Shared = { variant?: Variant; size?: Size };

type ButtonAsLink = Shared & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href">;
type ButtonAsButton = Shared & { href?: undefined } & ComponentPropsWithoutRef<"button">;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

export function buttonClasses({ variant = "primary", size = "md" }: Shared = {}) {
  return cn(base, variants[variant], sizes[size]);
}

/**
 * Pill button from the Figma `btn` component. Renders a Next.js Link when
 * `href` is given, otherwise a native button.
 */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, size, className, ...rest } = props;
    return (
      <Link data-fx={variant ?? "primary"} className={cn(buttonClasses({ variant, size }), className)} {...rest} />
    );
  }
  const { variant, size, className, type = "button", ...rest } = props;
  return (
    <button
      type={type}
      data-fx={variant ?? "primary"}
      className={cn(buttonClasses({ variant, size }), className)}
      {...rest}
    />
  );
}

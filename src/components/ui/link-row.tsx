import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

type LinkRowProps = {
  href: string;
  label: string;
  className?: string;
};

/**
 * Service list row from Figma "UI" (356:12149): top divider, 20/30 Medium
 * label and an arrow. Figma's hover variant (Variant2) sets the label bold;
 * on hover or keyboard focus the arrow also turns smoothly to point right
 * (requested 2026-12-02, not in Figma).
 * Row height: 48 (mobile), 60 (tablet), 80 (desktop).
 */
export function LinkRow({ href, label, className }: LinkRowProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-12 w-full shrink-0 items-center justify-between gap-4 border-t border-border text-xl font-medium md:h-15 lg:h-20",
        className,
      )}
    >
      <span className="min-w-0 flex-1 group-hover:font-bold group-focus-visible:font-bold">{label}</span>
      <ArrowUpRightIcon className="shrink-0 transition-transform duration-(--duration-slow) ease-standard group-hover:rotate-45 group-focus-visible:rotate-45" />
    </Link>
  );
}

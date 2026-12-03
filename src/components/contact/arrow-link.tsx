import type { ReactNode } from "react";

import { ArrowUpRightIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

/*
 * Figma "Links": a label followed by the 24px arrow-up-right icon, 2px apart.
 * Renders plain text when no href is known yet (e.g. social profiles).
 * Hover / keyboard focus matches the footer and service rows: the label turns
 * bold and the arrow turns to point right (requested 2026-12-03).
 */
export function ArrowLink({
  href,
  children,
  className,
  external,
}: {
  href?: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  const content = (
    <>
      {/* A hidden bold copy reserves the bold width so the arrow and neighbours don't shift. */}
      <span
        data-label={typeof children === "string" ? children : undefined}
        className="inline-flex min-w-0 flex-col break-words group-hover:font-bold group-focus-visible:font-bold after:invisible after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-label)]"
      >
        {children}
      </span>
      <ArrowUpRightIcon className="shrink-0 transition-transform duration-(--duration-slow) ease-standard group-hover:rotate-45 group-focus-visible:rotate-45" />
    </>
  );
  const classes = cn("group inline-flex items-center gap-0.5 font-medium", className);
  if (!href) return <span className={classes}>{content}</span>;
  return (
    <a href={href} className={classes} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {content}
    </a>
  );
}

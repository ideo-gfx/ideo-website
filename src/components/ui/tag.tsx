import { cn } from "@/lib/cn";

/**
 * Outlined label from the Figma "Tags/T1" component (service tags on Work
 * details): 1px #404040 border, 32px radius, 18px side padding, 14/24 text.
 * Text colour is inherited so the same tag works in the header (secondary
 * text) and on the next-case band (primary text).
 */
export function Tag({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <li
      className={cn(
        "flex items-center justify-center rounded-3xl border border-neutral-700 px-[1.125rem] text-xs whitespace-nowrap",
        className,
      )}
    >
      {children}
    </li>
  );
}

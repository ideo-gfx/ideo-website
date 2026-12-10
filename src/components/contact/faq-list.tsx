"use client";

import { useId, useState } from "react";

import { cn } from "@/lib/cn";

type FaqItem = { question: string; answer: string };

/*
 * FAQ accordion (Figma "Faq" items). The first answer is open, as drawn. Only
 * one answer is open at a time: opening a question closes the previous one
 * (requested 2026-12-09). Answers slide open by animating the grid row from
 * 0fr to 1fr, so the spacing and type stay exactly as drawn. Plus / minus icons are the Figma "plus 2" /
 * "minus 2" vectors (24px, 2px #F7F7F5 stroke).
 */
export function FaqList({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <ul className="flex flex-col gap-10 border-t border-neutral-700 pt-10">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <li key={item.question} className="border-b border-neutral-700 pb-10">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(i)}
              className="flex w-full cursor-pointer items-start gap-[1.0625rem] text-left"
            >
              <span className="w-[3.75rem] shrink-0 text-md font-medium text-fg-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1 text-xs font-medium text-fg md:text-[1.5rem] md:leading-[2.125rem] lg:max-w-[43.75rem]">
                {item.question}
              </span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
                <g stroke="#F7F7F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12H19" />
                  {/* The vertical stroke folds away so the plus eases into the minus. */}
                  <path
                    d="M12 5V19"
                    className={cn(
                      "origin-center transition-transform duration-(--duration-slow) ease-standard [transform-box:fill-box] motion-reduce:transition-none",
                      isOpen ? "scale-y-0" : "scale-y-100",
                    )}
                  />
                </g>
              </svg>
            </button>
            <div
              id={panelId}
              role="region"
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-(--duration-slow) ease-standard motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="pt-[2.125rem] pr-[2.5625rem] pl-[4.8125rem] text-2xs text-fg-muted md:text-xl lg:max-w-[calc(43.75rem+4.8125rem+2.5625rem)]">
                  {item.answer}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

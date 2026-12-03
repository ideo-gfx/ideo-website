"use client";

import { useId, useState } from "react";

type FaqItem = { question: string; answer: string };

/*
 * FAQ accordion (Figma "Faq" items). The first answer is open, as drawn; each
 * row toggles independently. Plus / minus icons are the Figma "plus 2" /
 * "minus 2" vectors (24px, 2px #F7F7F5 stroke).
 */
export function FaqList({ items }: { items: readonly FaqItem[] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ul className="flex flex-col gap-10 border-t border-neutral-700 pt-10">
      {items.map((item, i) => {
        const isOpen = open.has(i);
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
                <path
                  d={isOpen ? "M5 12H19" : "M5 12H19M12 5V19"}
                  stroke="#F7F7F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div id={panelId} role="region" hidden={!isOpen} className="mt-[2.125rem] pr-[2.5625rem] pl-[4.8125rem]">
              <p className="text-2xs text-fg-muted md:text-xl lg:max-w-[43.75rem]">{item.answer}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

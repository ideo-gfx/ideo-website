"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * The "On this page" list. On desktop it stays in view under the navbar while the copy scrolls
 * (requested 2026-12-02; Figma draws it static). It publishes its real height as --toc-h on the
 * row, so the last section can be at least that tall: jumping to it then keeps the whole list in
 * view below the navbar. Measured because long titles wrap onto two lines at 320px.
 */
export function LegalToc({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = ref.current;
    const row = nav?.parentElement;
    if (!nav || !row) return;
    const update = () => row.style.setProperty("--toc-h", `${nav.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      ref={ref}
      aria-labelledby="on-this-page"
      className="flex flex-col gap-5 lg:sticky lg:top-35 lg:w-80 lg:shrink-0"
    >
      {children}
    </nav>
  );
}

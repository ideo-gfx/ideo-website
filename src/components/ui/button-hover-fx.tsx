"use client";

import { useEffect } from "react";

/**
 * Button hover: a circle grows from where the pointer enters and fills the
 * button, and shrinks back toward where it leaves. The visuals are CSS in
 * globals.css (`[data-fx]`); this only tells each button where the pointer is.
 * Mounted once in the root layout. Mouse only: touch screens and
 * prefers-reduced-motion get no animation (see the CSS).
 */
export function ButtonHoverFx() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return undefined;

    const place = (el: HTMLElement, e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      /* radius to the farthest corner, so the circle always covers the whole button */
      const reach = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
      el.style.setProperty("--fx", `${x}px`);
      el.style.setProperty("--fy", `${y}px`);
      el.style.setProperty("--fr", `${Math.ceil(reach)}px`);
    };
    const target = (e: Event) => (e.target as Element | null)?.closest?.<HTMLElement>("[data-fx]") ?? null;

    const onOver = (e: PointerEvent) => {
      const el = target(e);
      if (el && !el.contains(e.relatedTarget as Node | null)) place(el, e);
    };
    const onOut = (e: PointerEvent) => {
      const el = target(e);
      if (el && !el.contains(e.relatedTarget as Node | null)) place(el, e);
    };
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return null;
}

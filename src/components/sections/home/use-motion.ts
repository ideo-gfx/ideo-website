"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

/* PLACEHOLDER MOTION HOOKS from the source home page repo; swap for the final animation library later. */

const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(reducedQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  );
}

/** Adds .is-visible to every [data-reveal] element inside the home page as it scrolls into view. */
export function useRevealOnScroll() {
  useEffect(() => {
    const els = document.querySelectorAll(".home-page [data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** 0 → 1 progress of an element travelling through the viewport. */
export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh - rect.top) / (vh + rect.height);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref]);
  return progress;
}

/**
 * Custom cursor for an area: while a fine pointer is over an element matching
 * `selector` inside `scope`, the `cursor` element follows it (eased) and gets
 * `is-active`. Snaps without easing under reduced motion.
 */
export function useFollowCursor(
  scope: RefObject<HTMLElement | null>,
  cursor: RefObject<HTMLElement | null>,
  selector: string,
) {
  useEffect(() => {
    const root = scope.current;
    const el = cursor.current;
    if (!root || !el) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    const reduced = window.matchMedia(reducedQuery).matches;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let active = false;

    const render = () => {
      frame = 0;
      x += (tx - x) * (reduced ? 1 : 0.25);
      y += (ty - y) * (reduced ? 1 : 0.25);
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) frame = requestAnimationFrame(render);
    };
    const setActive = (on: boolean) => {
      if (on === active) return;
      active = on;
      el.classList.toggle("is-active", on);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const over = (e.target as Element | null)?.closest(selector);
      tx = e.clientX;
      ty = e.clientY;
      if (over && !active) {
        // Appear at the pointer, not slide in from the last position.
        x = tx;
        y = ty;
      }
      setActive(Boolean(over));
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onLeave = () => setActive(false);
    const onScroll = () => setActive(false);

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [scope, cursor, selector]);
}

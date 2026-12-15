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

/**
 * Adds .is-visible to every [data-reveal] element inside the home page as it scrolls into view.
 * No element slides in any more; only the pricing cards use this, to start their meter bars filling.
 */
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
    let lastScroll = 0;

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
      // The browser fires pointermove again after the page scrolls under a still
      // mouse (same coordinates): that is not a real move, so it must not bring
      // the cursor back while content is passing under it.
      const moved = e.clientX !== tx || e.clientY !== ty;
      if (!moved && performance.now() - lastScroll < 400) return;
      const hit = (e.target as Element | null)?.closest(selector);
      // Only count it as "over" when the pointer is really inside that element's box.
      const box = hit?.getBoundingClientRect();
      const over =
        hit && box && e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom
          ? hit
          : null;
      tx = e.clientX;
      ty = e.clientY;
      if (over && !active) {
        // Appear at the pointer, not slide in from the last position.
        x = tx;
        y = ty;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      setActive(Boolean(over));
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onLeave = () => setActive(false);
    const onScroll = () => {
      lastScroll = performance.now();
      setActive(false);
    };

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

/**
 * Scroll distance (in viewport heights) over which the reel grows from small to full
 * screen. The pinned stretch is one viewport tall, so the reel is full a little before
 * it unpins and rests there, which also hides the light trailing of the easing.
 */
const REEL_RANGE_VH = 0.8;
/** Smoothing time constant (ms): a light trail behind the browser's own scrolling. */
const REEL_SMOOTHING_MS = 70;

/**
 * Scroll-linked expand for the show reel. The section is a tall track with a
 * sticky stage, so the page scrolls natively (the browser's own momentum and
 * smoothing apply, nothing hijacks the wheel). This hook only reads the scroll
 * position and writes `--reel-p` (0 to 1) on the section, eased a little so
 * it never steps. Under reduced motion the section stays small and static.
 */
export function useReelExpand(ref: RefObject<HTMLElement | null>) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduced) {
      el.dataset.reel = "static";
      return () => {
        delete el.dataset.reel;
      };
    }

    let target = 0;
    let shown = 0;
    let frame = 0;
    let last = 0;

    const read = () => {
      const range = window.innerHeight * REEL_RANGE_VH;
      target = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range));
    };
    const write = () => {
      el.style.setProperty("--reel-p", shown.toFixed(4));
      el.classList.toggle("is-full", shown >= 1);
    };
    const tick = (now: number) => {
      frame = 0;
      const dt = Math.min(64, now - (last || now));
      last = now;
      shown += (target - shown) * (1 - Math.exp(-dt / REEL_SMOOTHING_MS));
      if (Math.abs(target - shown) < 0.0008) shown = target;
      write();
      if (shown !== target) frame = requestAnimationFrame(tick);
      else last = 0;
    };
    const onScroll = () => {
      read();
      if (!frame && shown !== target) frame = requestAnimationFrame(tick);
    };

    read();
    shown = target;
    write();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, reduced]);
}

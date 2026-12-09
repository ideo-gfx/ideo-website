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

const DOWN_KEYS = new Set(["ArrowDown", "PageDown", "End", " ", "Spacebar"]);
const UP_KEYS = new Set(["ArrowUp", "PageUp", "Home"]);
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Scroll-locked expand / collapse for a section (show reel).
 * - Scrolling down into the section: page scrolling is held, the page glides so
 *   the section top meets the viewport top, and `progress` animates 0 → 1.
 * - Scrolling up at the top of the expanded section: scrolling is held again and
 *   the same animation plays in reverse (1 → 0), gliding the page back up.
 * Scrolling is released when each transition ends. Disabled under reduced motion.
 */
export function useScrollLockedExpand(
  ref: RefObject<HTMLElement | null>,
  frameRef: RefObject<HTMLElement | null>,
  duration = 1100,
) {
  const [progress, setProgress] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return undefined;

    let state: "small" | "running" | "full" = "small";
    let lockY = 0;
    let lastY = window.scrollY;
    let frame = 0;
    let touchY = 0;

    const jump = (y: number) => window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });

    const run = (to: 0 | 1) => {
      state = "running";
      const from = to === 1 ? 0 : 1;
      const startY = window.scrollY;
      const sectionTop = startY + el.getBoundingClientRect().top;
      // Expand: glide to the section top. Collapse: glide back to where the
      // expansion started (small frame centred in the viewport).
      const smallCentre = collapsedHeight() / 2;
      const targetY = to === 1 ? sectionTop : Math.max(0, sectionTop + smallCentre - window.innerHeight / 2);
      lockY = startY;
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        const e = easeInOutCubic(t);
        lockY = startY + (targetY - startY) * e;
        jump(lockY);
        setProgress(from + (to - from) * e);
        if (t < 1) {
          frame = requestAnimationFrame(step);
        } else {
          frame = 0;
          state = to === 1 ? "full" : "small";
          lastY = window.scrollY;
        }
      };
      frame = requestAnimationFrame(step);
    };

    // Height of the section when collapsed (read from its CSS --reel-h0).
    const collapsedHeight = () => {
      const probe = document.createElement("div");
      probe.style.height = "var(--reel-h0)";
      el.appendChild(probe);
      const h = probe.offsetHeight;
      probe.remove();
      return h;
    };
    // The frame's centre has reached the viewport centre.
    const frameAtCentre = () => {
      const f = (frameRef.current ?? el).getBoundingClientRect();
      return f.top + f.height / 2 <= window.innerHeight / 2 + 1 && el.getBoundingClientRect().bottom > 0;
    };
    const canExpand = () => state === "small" && frameAtCentre();
    const canCollapse = () => {
      const r = el.getBoundingClientRect();
      return state === "full" && r.top >= -window.innerHeight * 0.5 && r.top < window.innerHeight;
    };

    const intent = (dir: 1 | -1, e: Event) => {
      if (state === "running") {
        e.preventDefault();
      } else if (dir === 1 && canExpand()) {
        e.preventDefault();
        run(1);
      } else if (dir === -1 && canCollapse()) {
        e.preventDefault();
        run(0);
      }
    };

    // Would this downward scroll carry the frame centre past the viewport centre?
    const wouldReachCentre = (dy: number) => {
      const f = (frameRef.current ?? el).getBoundingClientRect();
      return state === "small" && f.top + f.height / 2 - dy <= window.innerHeight / 2 && f.bottom > 0;
    };
    const onWheel = (e: WheelEvent) => {
      if (state === "running") e.preventDefault();
      else if (e.deltaY > 0 && wouldReachCentre(e.deltaY)) {
        e.preventDefault();
        run(1);
      } else if (e.deltaY !== 0) intent(e.deltaY > 0 ? 1 : -1, e);
    };
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (state === "running") {
        e.preventDefault();
        return;
      }
      const d = touchY - (e.touches[0]?.clientY ?? 0);
      if (Math.abs(d) > 4) intent(d > 0 ? 1 : -1, e);
    };
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const down = DOWN_KEYS.has(e.key) && !(e.key === " " && e.shiftKey);
      const up = UP_KEYS.has(e.key) || (e.key === " " && e.shiftKey);
      if (down) intent(1, e);
      else if (up) intent(-1, e);
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (state === "running") {
        // Scrollbar drags or momentum can't move the page mid-transition.
        if (Math.abs(y - lockY) > 1) jump(lockY);
        return;
      }
      const r = el.getBoundingClientRect();
      if (state === "small" && y > lastY && frameAtCentre()) run(1);
      else if (state === "full" && y < lastY && r.top > 0 && r.top < window.innerHeight) run(0);
      else if (state === "full" && r.top >= window.innerHeight) {
        state = "small";
        setProgress(0);
      }
      lastY = y;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, frameRef, reduced, duration]);

  return reduced ? 0 : progress;
}

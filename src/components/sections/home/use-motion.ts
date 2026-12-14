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

/** Wheel distance (px) that takes the reel from small to full screen. */
const REEL_SCROLL_RANGE = 1000;
/** Smoothing time constant (ms): how softly the zoom follows the scroll. */
const REEL_SMOOTHING_MS = 110;
/** Ease is cut short once the zoom is this close (0-1) to where it is going. */
const SNAP_DISTANCE = 0.012;
/** Extra scroll kept during the end of the ease, and how long it takes to play out. */
const CARRY_MAX = 600;
const GLIDE_MS = 260;

/**
 * Scroll-scrubbed expand for a section (show reel).
 * Once the frame's centre reaches the viewport centre, page scrolling is held
 * and every scroll step zooms the frame a little further (REEL_SCROLL_RANGE px
 * of scrolling = fully open), eased so it glides instead of stepping. When it is
 * full screen scrolling is released; scrolling up at the open section zooms it
 * back out step by step and releases once it is small again.
 * `progress` is the eased 0 → 1 value. Disabled under reduced motion.
 */
export function useScrollLockedExpand(ref: RefObject<HTMLElement | null>, frameRef: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return undefined;

    let mode: "small" | "scrub" | "full" = "small";
    let target = 0; // where scrolling says the zoom should be
    let shown = 0; // eased value actually rendered
    let startY = 0; // page position with the small frame centred
    let topY = 0; // page position with the section at the top of the viewport
    let lastY = window.scrollY;
    let frame = 0;
    let last = 0;
    let touchY = 0;
    let carry = 0; // scroll received after the zoom was already aiming at its end

    const jump = (y: number) => window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
    const pathY = (p: number) => startY + (topY - startY) * p;

    const frameCentreOffset = () => {
      const f = (frameRef.current ?? el).getBoundingClientRect();
      return f.top + f.height / 2 - window.innerHeight / 2;
    };

    /** The zoom has reached an end: hand the page back to normal scrolling. */
    const settle = () => {
      if (target >= 1) {
        mode = "full";
        jump(topY);
      } else if (target <= 0) {
        mode = "small";
        jump(startY);
      }
      lastY = window.scrollY;
      if (carry !== 0) {
        glide(carry);
        carry = 0;
      }
    };

    /** Move the page by `total` px over a short ease-out, so no scroll input is lost. */
    const glide = (total: number) => {
      const from = window.scrollY;
      const t0 = performance.now();
      const run = (now: number) => {
        const p = Math.min(1, (now - t0) / GLIDE_MS);
        jump(from + total * (1 - (1 - p) ** 3));
        lastY = window.scrollY;
        if (p < 1) requestAnimationFrame(run);
      };
      requestAnimationFrame(run);
    };

    const tick = (now: number) => {
      frame = 0;
      const dt = Math.min(64, now - (last || now));
      last = now;
      shown += (target - shown) * (1 - Math.exp(-dt / REEL_SMOOTHING_MS));
      // Snap the last sliver of the ease so the end does not drag on.
      if (Math.abs(target - shown) < SNAP_DISTANCE) shown = target;
      if (mode === "scrub") jump(pathY(shown));
      setProgress(shown);

      if (mode === "scrub" && shown === target) settle();
      if (mode === "scrub" || shown !== target) frame = requestAnimationFrame(tick);
      else last = 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const engage = (from: 0 | 1) => {
      mode = "scrub";
      carry = 0;
      if (from === 0) {
        startY = window.scrollY + frameCentreOffset();
        topY = window.scrollY + el.getBoundingClientRect().top;
        shown = 0;
        target = 0;
      } else {
        shown = 1;
        target = 1;
      }
      jump(pathY(shown));
      kick();
    };

    const scrub = (delta: number) => {
      target = Math.min(1, Math.max(0, target + delta / REEL_SCROLL_RANGE));
      kick();
    };

    /** Handle one scroll step of `dy` px (positive = down). Returns true if it was consumed. */
    const step = (dy: number) => {
      if (dy === 0) return false;
      if (mode === "scrub") {
        // Already aiming at the end and the user keeps going: keep that extra
        // scroll and glide the page by it once the zoom has finished easing in.
        if ((dy > 0 && target >= 1) || (dy < 0 && target <= 0)) {
          carry = Math.max(-CARRY_MAX, Math.min(CARRY_MAX, carry + dy));
          return true;
        }
        carry = 0;
        scrub(dy);
        return true;
      }
      if (mode === "small" && dy > 0) {
        const off = frameCentreOffset();
        if (off - dy <= 0 && el.getBoundingClientRect().bottom > 0) {
          engage(0);
          scrub(dy);
          return true;
        }
      }
      if (mode === "full" && dy < 0 && Math.abs(el.getBoundingClientRect().top) <= 2) {
        engage(1);
        scrub(dy);
        return true;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      if (step(dy) || mode === "scrub") e.preventDefault();
    };
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0]?.clientY ?? 0;
      const dy = touchY - y;
      touchY = y;
      if (step(dy) || mode === "scrub") e.preventDefault();
    };
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const vh = window.innerHeight;
      let dy = 0;
      if (e.key === "ArrowDown") dy = 100;
      else if (e.key === "ArrowUp") dy = -100;
      else if (e.key === "PageDown" || (e.key === " " && !e.shiftKey)) dy = vh * 0.8;
      else if (e.key === "PageUp" || (e.key === " " && e.shiftKey)) dy = -vh * 0.8;
      else if (e.key === "End") dy = REEL_SCROLL_RANGE;
      else if (e.key === "Home") dy = -REEL_SCROLL_RANGE;
      else return;
      if (!DOWN_KEYS.has(e.key) && !UP_KEYS.has(e.key)) return;
      if (step(dy) || mode === "scrub") e.preventDefault();
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (mode === "scrub") {
        // Scrollbar drags or momentum can't move the page while the zoom runs.
        if (Math.abs(y - pathY(shown)) > 1) jump(pathY(shown));
        return;
      }
      const r = el.getBoundingClientRect();
      if (mode === "small" && y > lastY && frameCentreOffset() <= 0 && r.bottom > 0) engage(0);
      else if (mode === "full" && y < lastY && r.top >= -2 && r.top < window.innerHeight) engage(1);
      else if (mode === "full" && r.top >= window.innerHeight) {
        mode = "small";
        target = 0;
        shown = 0;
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
  }, [ref, frameRef, reduced]);

  return reduced ? 0 : progress;
}

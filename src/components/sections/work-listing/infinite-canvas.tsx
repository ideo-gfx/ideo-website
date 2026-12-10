"use client";

import { type CSSProperties, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";
import type { WorkCard as WorkCardData } from "@/types/content";

import { WorkCard } from "./work-card";

/** A card and its position in the tile, as CSS lengths (so the server render already matches Figma). */
export type CanvasSlot = {
  card: WorkCardData;
  left: string;
  top: string;
  /** Load reveal delay in ms: cards nearer the middle of the first screen come in first. */
  delay: number;
};

type InfiniteCanvasProps = {
  slots: CanvasSlot[];
  /** Size of the repeating tile, as CSS lengths. */
  tileWidth: string;
  tileHeight: string;
  sizes: string;
  className?: string;
  style?: CSSProperties;
};

type Geometry = {
  active: boolean;
  width: number;
  height: number;
  tileW: number;
  tileH: number;
  cardW: number;
  cardH: number;
  base: { x: number; y: number }[];
  copies: { x: number; y: number };
};

const mod = (n: number, m: number) => ((n % m) + m) % m;
/* Per-frame decay of a flick (60fps). */
const FRICTION = 0.95;
const DRAG_THRESHOLD = 6;
const KEY_STEP = 80;
/* Time constant (ms) of the ease-out glide toward the pan target: the canvas covers ~63% of the gap every TAU ms,
   whatever the frame rate. Larger is slower and softer. */
const TAU = 190;
/* Liquid zoom-out: cards shrink to ZOOM_MIN as the canvas speeds up (px per frame at 60fps for the full effect: ZOOM_SPEED),
   and the scale itself eases (slower out of the zoom than into it) so it never snaps. */
const ZOOM_MIN = 0.9;
const ZOOM_SPEED = 28;
const ZOOM_IN_TAU = 260;
const ZOOM_OUT_TAU = 520;
/* How long after the last movement the canvas counts as settled. */
const SETTLE_MS = 160;

/**
 * Reference-inspired extras that change the Figma look (audit section 8, B).
 * Off until the user approves them; `/work?preview=motion` turns them on.
 */
function useMotionPreview() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    // Read once after mount: the page is static, so the query is client-only.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOn(new URLSearchParams(window.location.search).get("preview") === "motion");
  }, []);
  return on;
}

/**
 * Endless card canvas (user request, 2026-12-01: "infinity scroll in 4
 * sides"). The tile of cards repeats in every direction; wheel, trackpad,
 * drag, touch and the keyboard pan it. The server render places one tile at
 * its Figma position, so the first screen is the frame; after mount the
 * cards are positioned with transforms and wrapped around the tile.
 */
export function InfiniteCanvas({ slots, tileWidth, tileHeight, sizes, className, style }: InfiniteCanvasProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const offset = useRef({ x: 0, y: 0 });
  /* Where wheel and key pans are heading; `offset` eases toward it. */
  const target = useRef({ x: 0, y: 0 });
  const cursorRef = useRef<HTMLDivElement>(null);
  const preview = useMotionPreview();
  const [hinted, setHinted] = useState(false);
  const geo = useRef<Geometry>({
    active: false,
    width: 0,
    height: 0,
    tileW: 0,
    tileH: 0,
    cardW: 0,
    cardH: 0,
    base: [],
    copies: { x: 1, y: 1 },
  });
  const [copies, setCopies] = useState({ x: 1, y: 1 });

  const place = useCallback(() => {
    const g = geo.current;
    if (!g.active) return;
    const periodX = g.tileW * g.copies.x;
    const periodY = g.tileH * g.copies.y;
    const n = slots.length;
    itemRefs.current.forEach((el, index) => {
      if (!el) return;
      const copy = Math.floor(index / n);
      const base = g.base[index % n];
      if (!base) return;
      const cx = copy % g.copies.x;
      const cy = Math.floor(copy / g.copies.x);
      // Keep every card inside [-card size, period - card size): it leaves one edge as it enters the other.
      const x = mod(base.x + cx * g.tileW - offset.current.x + g.cardW, periodX) - g.cardW;
      const y = mod(base.y + cy * g.tileH - offset.current.y + g.cardH, periodY) - g.cardH;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }, [slots.length]);

  /* Read the tile, the cards' Figma positions and how many tile copies fill the screen. */
  const measure = useCallback(() => {
    const root = rootRef.current;
    const probe = probeRef.current;
    const g = geo.current;
    if (!root || !probe || root.getClientRects().length === 0) {
      g.active = false;
      return null;
    }
    const base: { x: number; y: number }[] = [];
    let cardW = 0;
    let cardH = 0;
    slots.forEach((slot, i) => {
      const el = itemRefs.current[i];
      if (!el) return;
      el.style.transform = "";
      el.style.left = slot.left;
      el.style.top = slot.top;
      base.push({ x: el.offsetLeft, y: el.offsetTop });
      cardW = Math.max(cardW, el.offsetWidth);
      cardH = Math.max(cardH, el.offsetHeight);
    });
    itemRefs.current.forEach((el) => {
      if (!el) return;
      el.style.left = "0px";
      el.style.top = "0px";
    });
    const width = root.clientWidth;
    const height = root.clientHeight;
    const tileW = probe.offsetWidth;
    const tileH = probe.offsetHeight;
    const next = {
      x: Math.max(1, Math.ceil((width + cardW) / tileW)),
      y: Math.max(1, Math.ceil((height + cardH) / tileH)),
    };
    Object.assign(g, { active: true, width, height, tileW, tileH, cardW, cardH, base, copies: next });
    return next;
  }, [slots]);

  /* Measure on mount, on resize and whenever more copies were rendered. */
  useLayoutEffect(() => {
    const update = () => {
      const next = measure();
      if (!next) return;
      if (next.x !== copies.x || next.y !== copies.y) setCopies(next);
      place();
    };
    update();
    const observer = new ResizeObserver(update);
    if (rootRef.current) observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [copies, measure, place]);

  /* Input: wheel and trackpad anywhere on the page, drag and touch on the canvas, arrow keys. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let momentum = 0;
    let glide = 0;
    let settle = 0;
    let zoomFrame = 0;
    let zoomLast = 0;
    let lastMove = 0;
    let zoomPush = 0;
    let zoomPrev = { x: 0, y: 0 };

    const schedule = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          place();
        });
    };
    /* Marks the canvas as moving (cards ease down in the motion preview) until it settles. */
    const zoomLoop = (now: number) => {
      const dt = Math.min(64, now - zoomLast);
      zoomLast = now;
      const o = offset.current;
      const speed = (Math.hypot(o.x - zoomPrev.x, o.y - zoomPrev.y) / Math.max(1, dt)) * (1000 / 60);
      zoomPrev = { x: o.x, y: o.y };
      const push = "dragging" in root.dataset ? 1 : Math.min(1, speed / ZOOM_SPEED);
      /* Smooth the push itself so single-frame wheel ticks do not flicker the scale. */
      zoomPush += (push - zoomPush) * (1 - Math.exp(-dt / (push > zoomPush ? ZOOM_IN_TAU : ZOOM_OUT_TAU)));
      const eased = zoomPush * zoomPush * (3 - 2 * zoomPush);
      root.style.setProperty("--zoom", String(1 - (1 - ZOOM_MIN) * eased));
      if (zoomPush < 0.002 && push === 0 && now - lastMove > 250) {
        root.style.setProperty("--zoom", "1");
        zoomPush = 0;
        zoomFrame = 0;
        return;
      }
      zoomFrame = requestAnimationFrame(zoomLoop);
    };
    const startZoom = () => {
      if (zoomFrame || reduceMotion.matches) return;
      zoomLast = performance.now();
      zoomPrev = { ...offset.current };
      zoomFrame = requestAnimationFrame(zoomLoop);
    };
    const moving = () => {
      lastMove = performance.now();
      startZoom();
      root.dataset.panning = "";
      clearTimeout(settle);
      settle = window.setTimeout(() => delete root.dataset.panning, SETTLE_MS);
      setHinted(true);
    };
    const stopGlide = () => {
      cancelAnimationFrame(glide);
      glide = 0;
    };
    /* Eased pan for wheel, keys, drag and flick: the canvas glides toward the target. Instant with reduced motion. */
    const panTo = (dx: number, dy: number) => {
      target.current.x += dx;
      target.current.y += dy;
      moving();
      if (reduceMotion.matches) {
        offset.current = { ...target.current };
        schedule();
        return;
      }
      if (glide) return;
      let last = performance.now();
      const step = (now: number) => {
        const k = 1 - Math.exp(-Math.min(64, now - last) / TAU);
        last = now;
        const o = offset.current;
        const t = target.current;
        const rx = t.x - o.x;
        const ry = t.y - o.y;
        if (Math.abs(rx) < 0.5 && Math.abs(ry) < 0.5) {
          offset.current = { ...t };
          place();
          glide = 0;
          return;
        }
        o.x += rx * k;
        o.y += ry * k;
        moving();
        place();
        glide = requestAnimationFrame(step);
      };
      glide = requestAnimationFrame(step);
    };
    const stopMomentum = () => {
      cancelAnimationFrame(momentum);
      momentum = 0;
    };

    const onWheel = (event: WheelEvent) => {
      // Ctrl + wheel is pinch-zoom: leave it to the browser.
      if (!geo.current.active || event.ctrlKey) return;
      if ((event.target as Element | null)?.closest?.('[role="dialog"]')) return;
      event.preventDefault();
      stopMomentum();
      const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? geo.current.height : 1;
      let dx = event.deltaX * scale;
      let dy = event.deltaY * scale;
      if (event.shiftKey && dx === 0) [dx, dy] = [dy, 0];
      panTo(dx, dy);
    };

    const onKey = (event: KeyboardEvent) => {
      if (!geo.current.active || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest?.('input, textarea, select, [contenteditable="true"], [role="dialog"]')) return;
      const page = geo.current.height * 0.8;
      const moves: Record<string, [number, number]> = {
        ArrowUp: [0, -KEY_STEP],
        ArrowDown: [0, KEY_STEP],
        ArrowLeft: [-KEY_STEP, 0],
        ArrowRight: [KEY_STEP, 0],
        PageUp: [0, -page],
        PageDown: [0, page],
        " ": [0, event.shiftKey ? -page : page],
      };
      const move = moves[event.key];
      if (!move || (event.key === " " && target?.closest?.("a, button"))) return;
      event.preventDefault();
      stopMomentum();
      panTo(move[0], move[1]);
    };

    /* Drag (mouse) and swipe (touch, pen). A drag never opens the card under it. */
    let pointer: { id: number; x: number; y: number; t: number; moved: boolean } | null = null;
    let start = { x: 0, y: 0 };
    let velocity = { x: 0, y: 0 };
    let dragged = false;

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      stopMomentum();
      dragged = false;
      velocity = { x: 0, y: 0 };
      start = { x: event.clientX, y: event.clientY };
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, t: event.timeStamp, moved: false };
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!pointer || event.pointerId !== pointer.id) return;
      if (!pointer.moved) {
        if (Math.hypot(event.clientX - start.x, event.clientY - start.y) < DRAG_THRESHOLD) return;
        pointer.moved = true;
        dragged = true;
        root.dataset.dragging = "";
        root.setPointerCapture(event.pointerId);
      }
      const dx = event.clientX - pointer.x;
      const dy = event.clientY - pointer.y;
      const dt = Math.max(1, event.timeStamp - pointer.t);
      velocity = { x: 0.8 * (dx / dt) + 0.2 * velocity.x, y: 0.8 * (dy / dt) + 0.2 * velocity.y };
      pointer = { ...pointer, x: event.clientX, y: event.clientY, t: event.timeStamp };
      panTo(-dx, -dy);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!pointer || event.pointerId !== pointer.id) return;
      delete root.dataset.dragging;
      const flick = pointer.moved && !reduceMotion.matches;
      pointer = null;
      if (!flick) return;
      let v = { x: velocity.x * 16, y: velocity.y * 16 };
      const step = () => {
        v = { x: v.x * FRICTION, y: v.y * FRICTION };
        if (Math.hypot(v.x, v.y) < 0.3) return stopMomentum();
        panTo(-v.x, -v.y);
        momentum = requestAnimationFrame(step);
      };
      momentum = requestAnimationFrame(step);
    };
    const onClickCapture = (event: MouseEvent) => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
      dragged = false;
    };

    /* Tabbing to a card that is off screen brings it to the middle. */
    const onFocusIn = (event: FocusEvent) => {
      const item = (event.target as Element | null)?.closest?.("li");
      if (!item || !geo.current.active) return;
      const box = item.getBoundingClientRect();
      const view = root.getBoundingClientRect();
      const inside =
        box.left >= view.left && box.right <= view.right && box.top >= view.top && box.bottom <= view.bottom;
      if (inside) return;
      stopMomentum();
      stopGlide();
      offset.current.x += box.left + box.width / 2 - (view.left + view.width / 2);
      offset.current.y += box.top + box.height / 2 - (view.top + view.height / 2);
      target.current = { ...offset.current };
      place();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerup", onPointerUp);
    root.addEventListener("pointercancel", onPointerUp);
    root.addEventListener("click", onClickCapture, true);
    root.addEventListener("focusin", onFocusIn);
    return () => {
      cancelAnimationFrame(frame);
      stopMomentum();
      stopGlide();
      clearTimeout(settle);
      cancelAnimationFrame(zoomFrame);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", onPointerUp);
      root.removeEventListener("pointercancel", onPointerUp);
      root.removeEventListener("click", onClickCapture, true);
      root.removeEventListener("focusin", onFocusIn);
    };
  }, [place]);

  /* Motion preview: a label that trails the pointer, "Drag" on the canvas and "View ↗" on a card. */
  useEffect(() => {
    const root = rootRef.current;
    const cursor = cursorRef.current;
    if (!root || !cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const label = cursor.firstElementChild!.firstElementChild as HTMLElement;
    let raf = 0;
    const at = { x: 0, y: 0 };
    const to = { x: 0, y: 0 };
    let shown = false;
    const draw = () => {
      const k = reduceMotion ? 1 : 0.2;
      at.x += (to.x - at.x) * k;
      at.y += (to.y - at.y) * k;
      cursor.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
      raf = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.3 ? requestAnimationFrame(draw) : 0;
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const onCard = !!(event.target as Element | null)?.closest?.("a") && !("dragging" in root.dataset);
      const box = root.getBoundingClientRect();
      to.x = event.clientX - box.left;
      to.y = event.clientY - box.top;
      if (!shown) {
        at.x = to.x;
        at.y = to.y;
        shown = true;
      }
      label.textContent = onCard ? "View" : "Drag";
      if (onCard) cursor.dataset.card = "";
      else delete cursor.dataset.card;
      cursor.dataset.visible = "";
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onLeave = () => {
      shown = false;
      delete cursor.dataset.visible;
    };
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [preview]);

  const total = slots.length * copies.x * copies.y;

  return (
    <div
      ref={rootRef}
      data-work-preview={preview || undefined}
      className={cn(
        "group/canvas absolute inset-0 touch-none overflow-clip select-none can-hover:cursor-none",
        className,
      )}
      style={{ ...style, "--zoom": 1 } as CSSProperties}
    >
      <div
        ref={probeRef}
        aria-hidden
        className="pointer-events-none invisible absolute top-0 left-0"
        style={{ width: tileWidth, height: tileHeight }}
      />
      <ul>
        {Array.from({ length: total }, (_, index) => {
          const slot = slots[index % slots.length];
          const isCopy = index >= slots.length;
          return (
            <li
              key={index}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              /* Copies repeat the first tile for panning; screen readers and Tab see each card once. */
              aria-hidden={isCopy || undefined}
              inert={isCopy || undefined}
              className="absolute will-change-transform"
              style={isCopy ? { left: 0, top: 0 } : { left: slot.left, top: slot.top }}
            >
              {/* Load reveal (motion only). The settle scale only runs in the motion preview. */}
              <div
                className="scale-(--zoom) animate-work-reveal will-change-[scale] motion-reduce:animate-none"
                style={{ animationDelay: `${slot.delay}ms` }}
              >
                <WorkCard {...slot.card} sizes={sizes} />
              </div>
            </li>
          );
        })}
      </ul>
      <div
        ref={cursorRef}
        aria-hidden
        className="group/cursor pointer-events-none absolute top-0 left-0 z-10 hidden can-hover:block"
      >
        {/* Same button as the home page Selected Work cursor: light fill, spaced caps, pink arrow. */}
        <span className="flex -translate-x-1/2 -translate-y-1/2 scale-60 items-center gap-2 rounded-[2px] bg-neutral-50 px-[18px] py-2.5 text-sm/5 font-medium tracking-[0.12em] whitespace-nowrap text-neutral-900 uppercase opacity-0 transition-[opacity,scale] duration-300 ease-(--ease-out-expo) group-data-visible/cursor:scale-100 group-data-visible/cursor:opacity-100 motion-reduce:transition-none">
          <span>View</span>
          <span className="text-pink-500 not-group-data-card/cursor:hidden">↗</span>
        </span>
      </div>
      {preview && (
        <p
          aria-hidden
          className={cn(
            "pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-pill border border-neutral-50/20 bg-neutral-900/60 px-4 py-2 text-xs whitespace-nowrap text-neutral-350 backdrop-blur-md transition-[opacity,translate] duration-700 ease-(--ease-out-expo)",
            hinted && "translate-y-4 opacity-0",
          )}
        >
          Drag or scroll to explore
        </p>
      )}
    </div>
  );
}

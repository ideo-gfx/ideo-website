"use client";

import { useEffect, useRef } from "react";

/**
 * Dot grid that lights up in a soft comet trail behind the mouse.
 * The blob chases the pointer with a lag (so it swings after fast moves), is
 * stamped along its path so there are no gaps, and fades out slowly from the
 * tail. Core = full rings, edge = small dots, a few grey rings scattered.
 * Sits behind the content of its parent (the parent needs `position: relative`)
 * and listens on the window, so it works under draggable canvases too.
 * Brand colours only: pink-500 / pink-400 with neutral-400 accents (tokens.css).
 * Off on touch screens and with prefers-reduced-motion.
 */
const GAP = 12;
const RADIUS = 92; /* brush radius in px */
const START_RADIUS = 56; /* small ring area where a movement starts */
const START_FADE_MS = 1800; /* the start area outlasts the trail so the path reads start to finish */
const FOLLOW = 0.16; /* 0-1: how fast the blob catches up with the mouse per frame */
const TRAIL_MS = 420; /* the trail behind the pointer fades out quickly */
const IDLE_MS = 60; /* no mouse movement for this long = still */
const HEAD_FADE_MS = 1600; /* the rings around the pointer fade out slowly once it is still */
const PINK_500 = "209,92,156"; /* --ideo-pink-500 */
const PINK_400 = "227,126,178"; /* --ideo-pink-400 */
const GREY = "163,163,159"; /* --ideo-neutral-400 */

/* stable per-dot random 0-1 */
const hash = (c: number, r: number) => {
  const x = Math.sin(c * 127.1 + r * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export function DotRingField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return undefined;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return undefined;

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let heat = new Float32Array(0);
    let keep = new Uint8Array(0); /* 1 = dot belongs to a start area and fades slower */
    let tx = 0; /* mouse */
    let ty = 0;
    let sx = 0; /* smoothed blob */
    let sy = 0;
    let hasPointer = false;
    let raf = 0;
    let last = 0;
    let lastMove = 0;
    let visible = true;

    const resize = () => {
      const r = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      heat = new Float32Array(cols * rows);
      keep = new Uint8Array(cols * rows);
    };

    /* light every dot within the brush around (x, y) */
    const stamp = (x: number, y: number, radius = RADIUS, slow = false) => {
      const c0 = Math.max(0, Math.floor((x - radius) / GAP));
      const c1 = Math.min(cols - 1, Math.ceil((x + radius) / GAP));
      const r0 = Math.max(0, Math.floor((y - radius) / GAP));
      const r1 = Math.min(rows - 1, Math.ceil((y + radius) / GAP));
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const d = Math.hypot(c * GAP - x, r * GAP - y) / radius;
          if (d >= 1) continue;
          /* ragged edge: each dot has its own reach */
          const v = 1 - d / (0.72 + 0.28 * hash(c, r));
          if (v > heat[r * cols + c]) {
            heat[r * cols + c] = Math.min(1, v * 1.8);
            keep[r * cols + c] = slow ? 1 : 0;
          }
        }
      }
    };

    const draw = (now: number) => {
      raf = 0;
      const dt = Math.min(64, last ? now - last : 16);
      last = now;

      /* chase the mouse, stamping along the way so fast moves leave no gaps */
      const still = now - lastMove > IDLE_MS;
      if (hasPointer && !still) {
        const k = 1 - Math.pow(1 - FOLLOW, dt / 16.67);
        const nx = sx + (tx - sx) * k;
        const ny = sy + (ty - sy) * k;
        const steps = Math.max(1, Math.ceil(Math.hypot(nx - sx, ny - sy) / (RADIUS * 0.25)));
        for (let i = 1; i <= steps; i++) stamp(sx + ((nx - sx) * i) / steps, sy + ((ny - sy) * i) / steps);
        sx = nx;
        sy = ny;
      }

      const trailDecay = Math.pow(0.05, dt / TRAIL_MS);
      const headDecay = Math.pow(0.05, dt / HEAD_FADE_MS);
      const startDecay = Math.pow(0.05, dt / START_FADE_MS);
      ctx.clearRect(0, 0, w, h);
      let alive = hasPointer && !still;
      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          /* only the rings still around the pointer linger; everything else is trail */
          const nearHead = still && Math.hypot(c * GAP - sx, r * GAP - sy) < RADIUS * 1.1;
          const v = heat[i] * (nearHead ? headDecay : keep[i] ? startDecay : trailDecay);
          if (v < 0.04) {
            heat[i] = 0;
            continue;
          }
          heat[i] = v;
          alive = true;
          const rnd = hash(c + 91, r + 17);
          const tone = rnd < 0.12 ? GREY : rnd < 0.6 ? PINK_500 : PINK_400;
          ctx.fillStyle = ctx.strokeStyle = `rgba(${tone},${Math.min(1, 0.35 + v * 1.2).toFixed(2)})`;
          ctx.beginPath();
          if (v > 0.38) {
            ctx.arc(c * GAP, r * GAP, 2.6 + v * 1.1, 0, Math.PI * 2);
            ctx.stroke();
          } else {
            ctx.arc(c * GAP, r * GAP, 1 + v * 2.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      if (alive && visible) raf = requestAnimationFrame(draw);
      else last = 0;
    };
    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = host.getBoundingClientRect();
      const now = performance.now();
      const starting = !hasPointer || now - lastMove > IDLE_MS;
      lastMove = now;
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (starting) {
        /* a new movement begins: mark the start with a small ring area, the blob sets off from there */
        sx = tx;
        sy = ty;
        hasPointer = true;
        stamp(tx, ty, START_RADIUS, true);
      }
      wake();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    const ro = new ResizeObserver(resize);
    resize();
    io.observe(host);
    ro.observe(host);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 h-full w-full ${className ?? ""}`}
    />
  );
}

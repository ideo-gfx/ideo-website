"use client";

import { useEffect, useRef } from "react";

/**
 * Dot grid that opens into rings around the mouse and fades behind it.
 * Sits behind the content of its parent (the parent needs `position: relative`)
 * and listens on the window, so it works under draggable canvases too.
 * Brand colours only: neutral-600 → pink-500 → pink-400 (see tokens.css).
 * Off on touch screens and with prefers-reduced-motion.
 */
const GAP = 18;
const RADIUS = 190;
const DECAY = 0.93;
const REST = [92, 92, 92];
const MID = [209, 92, 156]; /* --ideo-pink-500 */
const HOT = [227, 126, 178]; /* --ideo-pink-400 */

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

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
    let px = -9999;
    let py = -9999;
    let raf = 0;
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
    };

    const draw = () => {
      raf = 0;
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      const c0 = Math.max(0, Math.floor((px - RADIUS) / GAP));
      const c1 = Math.min(cols - 1, Math.ceil((px + RADIUS) / GAP));
      const r0 = Math.max(0, Math.floor((py - RADIUS) / GAP));
      const r1 = Math.min(rows - 1, Math.ceil((py + RADIUS) / GAP));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          let v = heat[i] * DECAY;
          if (c >= c0 && c <= c1 && r >= r0 && r <= r1) {
            const d = Math.hypot(c * GAP - px, r * GAP - py) / RADIUS;
            if (d < 1) {
              /* a little per-dot variation so the edge looks scattered, not circular */
              const jitter = 0.78 + 0.22 * Math.sin(c * 12.9898 + r * 78.233);
              v = Math.max(v, (1 - d) * (1 - d) * jitter);
            }
          }
          if (v < 0.015) {
            heat[i] = 0;
            continue;
          }
          heat[i] = v;
          alive = true;
          const [cr, cg, cb] = v < 0.5 ? mix(REST, MID, v * 2) : mix(MID, HOT, (v - 0.5) * 2);
          const x = c * GAP;
          const y = r * GAP;
          const radius = 1 + v * 5;
          ctx.fillStyle = ctx.strokeStyle = `rgba(${cr},${cg},${cb},${Math.min(1, 0.25 + v * 1.1)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          if (v > 0.3) {
            ctx.lineWidth = 1.5;
            ctx.stroke();
          } else {
            ctx.fill();
          }
        }
      }
      if (alive && visible) raf = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = host.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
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

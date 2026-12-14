"use client";

import { useEffect, useRef } from "react";

/**
 * Animated 3D dot sphere: a shell of dots whose radius is pushed in and out by
 * slow moving noise, so it slowly morphs like a soft blob. Drawn on a 2D canvas
 * with a perspective projection (no WebGL, no extra dependency). Blue at the
 * front and top, purple towards the bottom, back-facing dots fainter.
 * Gently leans toward the mouse; paused off screen; a still frame with
 * prefers-reduced-motion.
 */
const COUNT = 6500;
const BUCKETS = 28; /* colour steps; dots of one colour are drawn in one path */
const BLUE: [number, number, number] = [74, 168, 255];
const PURPLE: [number, number, number] = [166, 108, 255];
const NAVY: [number, number, number] = [58, 64, 110];

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/* cheap smooth 3D noise (sum of sines), roughly -1..1 */
function noise(x: number, y: number, z: number, t: number) {
  return (
    Math.sin(x * 1.7 + t * 0.9 + Math.sin(y * 1.3 - t * 0.6)) * 0.45 +
    Math.sin(y * 2.1 - t * 0.7 + Math.sin(z * 1.1 + t * 0.5)) * 0.35 +
    Math.sin(z * 2.6 + x * 0.8 + t * 0.55) * 0.2
  );
}

const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));

export function DotBlob({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    /* unit sphere points */
    const ux = new Float32Array(COUNT);
    const uy = new Float32Array(COUNT);
    const uz = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i += 1) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * GOLDEN;
      ux[i] = Math.cos(a) * r;
      uy[i] = y;
      uz[i] = Math.sin(a) * r;
    }

    const colours = Array.from({ length: BUCKETS }, (_, b) => {
      const k = b / (BUCKETS - 1);
      const c = mix(BLUE, PURPLE, k);
      return { front: `rgba(${c[0]},${c[1]},${c[2]},0.9)`, back: `rgba(${mix(c, NAVY, 0.6).join(",")},0.35)` };
    });

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let tiltX = 0;
    let tiltY = 0;
    let goalX = 0;
    let goalY = 0;

    const resize = () => {
      const r = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };

    const frame = (ms: number) => {
      const t = ms / 1000;
      tiltX += (goalX - tiltX) * 0.04;
      tiltY += (goalY - tiltY) * 0.04;
      const spin = t * 0.12 + tiltY;
      const cs = Math.cos(spin);
      const sn = Math.sin(spin);
      const cx = Math.cos(tiltX);
      const sx = Math.sin(tiltX);
      const scale = Math.min(w, h) * 0.3;
      const front: number[][] = Array.from({ length: BUCKETS }, () => []);
      const back: number[][] = Array.from({ length: BUCKETS }, () => []);

      for (let i = 0; i < COUNT; i += 1) {
        const n = noise(ux[i] * 2.1, uy[i] * 2.1, uz[i] * 2.1, t);
        const rad = 1 + n * 0.5;
        let x = ux[i] * rad;
        let y = uy[i] * rad;
        let z = uz[i] * rad;
        /* spin around Y, lean around X */
        const x1 = x * cs + z * sn;
        const z1 = -x * sn + z * cs;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        x = x1;
        y = y2;
        z = z2;
        const persp = 3.2 / (3.2 - z);
        const px = w / 2 + x * scale * persp;
        const py = h / 2 + y * scale * persp;
        const k = Math.min(1, Math.max(0, (y + 1.2) / 2.4));
        const bucket = Math.round(k * (BUCKETS - 1));
        const size = (0.7 + (z + 1.4) * 0.55) * persp * (dpr > 1 ? 1 : 1.05);
        (z >= 0 ? front : back)[bucket].push(px, py, size);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const [layer, key] of [
        [back, "back"],
        [front, "front"],
      ] as const) {
        for (let b = 0; b < BUCKETS; b += 1) {
          const list = layer[b];
          if (!list.length) continue;
          ctx.fillStyle = colours[b][key];
          ctx.beginPath();
          for (let j = 0; j < list.length; j += 3) {
            ctx.moveTo(list[j] + list[j + 2], list[j + 1]);
            ctx.arc(list[j], list[j + 1], list[j + 2], 0, Math.PI * 2);
          }
          ctx.fill();
        }
      }
    };

    const loop = (ms: number) => {
      if (visible) frame(ms);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const r = host.getBoundingClientRect();
      goalY = ((event.clientX - (r.left + r.width / 2)) / window.innerWidth) * 0.8;
      goalX = ((event.clientY - (r.top + r.height / 2)) / window.innerHeight) * 0.5;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    if (reduce.matches) {
      frame(4000);
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}

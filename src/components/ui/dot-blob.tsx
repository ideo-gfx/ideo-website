"use client";

import { useEffect, useRef } from "react";

/**
 * 3D dot blob: a shell of dots shaped by noise, drawn on a 2D canvas with a
 * perspective projection (no WebGL, no extra dependency). Blue at the top,
 * purple towards the bottom, back-facing dots fainter.
 * It stays perfectly still until the mouse is over it. Then the dots near the
 * cursor are pushed away and spring back like a ripple, and the whole shape
 * leans toward the pointer. Nothing is redrawn while it is at rest. Touch
 * screens and prefers-reduced-motion get the still shape.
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
    const interactive = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );

    /* resting shape: noise-displaced sphere, computed once */
    const bx = new Float32Array(COUNT);
    const by = new Float32Array(COUNT);
    const bz = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i += 1) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * GOLDEN;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const rad = 1 + noise(x * 2.1, y * 2.1, z * 2.1, 3.2) * 0.5;
      bx[i] = x * rad;
      by[i] = y * rad;
      bz[i] = z * rad;
    }
    /* per-dot push offset and velocity, in view space */
    const ox = new Float32Array(COUNT);
    const oy = new Float32Array(COUNT);
    const oz = new Float32Array(COUNT);
    const vx = new Float32Array(COUNT);
    const vy = new Float32Array(COUNT);
    const vz = new Float32Array(COUNT);

    const colours = Array.from({ length: BUCKETS }, (_, b) => {
      const k = b / (BUCKETS - 1);
      const c = mix(BLUE, PURPLE, k);
      return { front: `rgba(${c[0]},${c[1]},${c[2]},0.9)`, back: `rgba(${mix(c, NAVY, 0.6).join(",")},0.35)` };
    });

    let w = 0;
    let h = 0;
    let dpr = 1;
    let scale = 1;
    let raf = 0;
    let visible = true;
    let hovering = false;
    let px = 0; /* pointer, canvas px */
    let py = 0;
    let lastPx = 0;
    let lastPy = 0;
    let tiltX = 0;
    let tiltY = 0;
    let goalX = 0;
    let goalY = 0;
    let energy = 0;

    const resize = () => {
      const r = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      scale = Math.min(w, h) * 0.3;
    };

    const frame = () => {
      tiltX += (goalX - tiltX) * 0.06;
      tiltY += (goalY - tiltY) * 0.06;
      const spin = 0.5 + tiltY;
      const cs = Math.cos(spin);
      const sn = Math.sin(spin);
      const cx = Math.cos(tiltX);
      const sx = Math.sin(tiltX);
      const speed = Math.min(1, Math.hypot(px - lastPx, py - lastPy) / 40);
      lastPx = px;
      lastPy = py;
      const reach = scale * 0.85; /* push radius in px */
      const front: number[][] = Array.from({ length: BUCKETS }, () => []);
      const back: number[][] = Array.from({ length: BUCKETS }, () => []);
      let moving = 0;

      for (let i = 0; i < COUNT; i += 1) {
        /* rest position, spun and tilted */
        const x1 = bx[i] * cs + bz[i] * sn;
        const z1 = -bx[i] * sn + bz[i] * cs;
        const y2 = by[i] * cx - z1 * sx;
        const z2 = by[i] * sx + z1 * cx;

        /* spring back to rest */
        vx[i] = (vx[i] - ox[i] * 0.07) * 0.88;
        vy[i] = (vy[i] - oy[i] * 0.07) * 0.88;
        vz[i] = (vz[i] - oz[i] * 0.07) * 0.88;

        if (hovering) {
          const persp0 = 3.2 / (3.2 - (z2 + oz[i]));
          const dx = w / 2 + (x1 + ox[i]) * scale * persp0 - px;
          const dy = h / 2 + (y2 + oy[i]) * scale * persp0 - py;
          const d = Math.hypot(dx, dy);
          if (d < reach) {
            const f = (1 - d / reach) ** 2 * (0.005 + speed * 0.016) * (z2 > -0.2 ? 1 : 0.4);
            const inv = 1 / (d + 8);
            vx[i] += dx * inv * f * 14;
            vy[i] += dy * inv * f * 14;
            vz[i] += f * 5; /* pop toward the viewer */
          }
        }

        ox[i] = Math.max(-0.5, Math.min(0.5, ox[i] + vx[i]));
        oy[i] = Math.max(-0.5, Math.min(0.5, oy[i] + vy[i]));
        oz[i] = Math.max(-0.5, Math.min(0.5, oz[i] + vz[i]));
        moving += Math.abs(vx[i]) + Math.abs(vy[i]) + Math.abs(vz[i]) + Math.abs(ox[i]) + Math.abs(oy[i]);

        const x = x1 + ox[i];
        const y = y2 + oy[i];
        const z = z2 + oz[i];
        const persp = 3.2 / (3.2 - z);
        const dotX = w / 2 + x * scale * persp;
        const dotY = h / 2 + y * scale * persp;
        const k = Math.min(1, Math.max(0, (y + 1.2) / 2.4));
        const bucket = Math.round(k * (BUCKETS - 1));
        const size = (0.7 + (z + 1.4) * 0.55) * persp * (dpr > 1 ? 1 : 1.05);
        (z >= 0 ? front : back)[bucket].push(dotX, dotY, size);
      }
      energy = moving;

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

    /* run frames only while something is moving */
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    function loop() {
      raf = 0;
      if (!visible) return;
      frame();
      const settling = Math.abs(goalX - tiltX) + Math.abs(goalY - tiltY) > 0.0005;
      if (hovering || energy > 0.05 || settling) raf = requestAnimationFrame(loop);
    }

    const onMove = (event: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      px = event.clientX - r.left;
      py = event.clientY - r.top;
      goalY = ((px - w / 2) / w) * 0.7;
      goalX = ((py - h / 2) / h) * 0.5;
      hovering = true;
      wake();
    };
    const onLeave = () => {
      hovering = false;
      goalX = 0;
      goalY = 0;
      wake();
    };

    resize();
    frame();
    const observer = new ResizeObserver(() => {
      resize();
      frame();
    });
    observer.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    io.observe(host);

    if (interactive.matches) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}

import type { CSSProperties } from "react";

import type { WorkListing } from "@/types/content";

import { InfiniteCanvas } from "./infinite-canvas";

/* Figma "Projects-Card" (375:7173) on the 1920 frame, in frame pixels. */
const FIGMA_CARD_W = 456.579;
const FIGMA_IMAGE_H = 295.02;
/* 2026-12-16 (requested): wider cards and tighter gaps than the Figma frame.
   Cards are 13% wider (column pitch unchanged, so the side gap drops from 131
   to about 72 frame px) and the row pitch is 20% tighter. */
const CARD_SCALE = 1.13;
const ROW_SCALE = 0.8;
const CARD_W = FIGMA_CARD_W * CARD_SCALE;
const IMAGE_H = FIGMA_IMAGE_H * CARD_SCALE;

/* Load reveal: cards nearer the middle of the first screen (960, 540) come in first. */
const revealDelay = (x: number, y: number) =>
  Math.min(480, Math.round(Math.hypot(x + CARD_W / 2 - 960, y * ROW_SCALE + 171 - 540) * 0.22));

/**
 * 1024px and up: the 1920 "work listing" frame (529:17787) as an endless
 * canvas. One frame pixel is `--u` = viewport / 1920 (1px from 1920 up), so
 * the cards keep their Figma positions at any window size; type keeps its
 * 1920 size. The tile is centred when the window is wider than 1920.
 */
export function WorkCanvas({ canvas }: Pick<WorkListing, "canvas">) {
  return (
    <InfiniteCanvas
      className="hidden lg:block"
      sizes="(min-width: 1920px) 516px, 27vw"
      tileWidth={`calc(${canvas.width} * var(--u))`}
      tileHeight={`calc(${canvas.height * ROW_SCALE} * var(--u))`}
      slots={canvas.slots.map(({ x, y, card }) => ({
        card,
        left: `calc(50% - 960 * var(--u) + ${x} * var(--u))`,
        top: `calc(${y * ROW_SCALE} * var(--u))`,
        delay: revealDelay(x, y),
      }))}
      style={
        {
          "--u": "min(100cqw / 1920, 1px)",
          "--work-card-w": `calc(${CARD_W} * var(--u))`,
          "--work-img-w": `calc(${CARD_W} * var(--u))`,
          "--work-img-h": `calc(${IMAGE_H} * var(--u))`,
          "--work-img-r": "calc(16.858 * var(--u))",
          "--work-label-gap": "calc(16.858 * var(--u))",
          "--work-title-fs": "1.25rem" /* 20 / 30 Bold */,
          "--work-title-lh": "1.875rem",
          "--work-meta-fs": "0.75rem" /* 12 / 22 */,
          "--work-meta-lh": "1.375rem",
        } as CSSProperties
      }
    />
  );
}

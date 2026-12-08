"use client";

import { useRef, type ReactNode } from "react";

import { workCursorLabel } from "@/content/home";

import { useFollowCursor } from "./use-motion";

/**
 * Wraps the Selected Work grid. Over a card's image the mouse cursor turns into
 * a "View Case Study" button that follows the pointer; elsewhere it is normal.
 */
export function WorkCursorArea({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  useFollowCursor(scope, cursor, ".project__media");
  return (
    <div ref={scope} className="works__cursor-area">
      {children}
      <span ref={cursor} className="work-cursor" aria-hidden="true">
        {workCursorLabel}
        <span className="work-cursor__arrow">↗</span>
      </span>
    </div>
  );
}

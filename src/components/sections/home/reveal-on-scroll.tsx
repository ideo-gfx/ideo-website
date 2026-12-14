"use client";

import { useRevealOnScroll } from "./use-motion";

/** Marks [data-reveal] elements visible on scroll (pricing meter bars); there is no slide-in animation. */
export function RevealOnScroll() {
  useRevealOnScroll();
  return null;
}

"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

import { useReelExpand } from "./use-motion";

const REEL_SRC = "/video/ideo-watch-reel.mp4";
const REEL_POSTER = "/video/ideo-watch-reel-poster.jpg";

export function HomeShowreel() {
  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const loopRef = useRef<HTMLVideoElement>(null);
  // Scrolling through the tall section grows the reel to fill the viewport
  // while its stage stays pinned (see useReelExpand).
  useReelExpand(sectionRef);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // The framed reel plays silently on a loop while on screen (poster only for
  // reduced motion) and pauses while the full-screen dialog is playing it.
  useEffect(() => {
    const video = loopRef.current;
    if (!video) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !open) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [open]);

  return (
    <section ref={sectionRef} data-theme="light" className="showreel section-light" aria-label="Show reel">
      <div className="showreel__stage">
        <div className="showreel__text marquee" aria-hidden="true">
          <div className="marquee-track" style={{ "--marquee-duration": "24s" } as CSSProperties}>
            <span>WATCH SHOW REEL&nbsp;</span>
            <span>WATCH SHOW REEL&nbsp;</span>
            <span>WATCH SHOW REEL&nbsp;</span>
            <span>WATCH SHOW REEL&nbsp;</span>
          </div>
        </div>

        <button type="button" className="showreel__poster" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <video
            ref={loopRef}
            src={REEL_SRC}
            poster={REEL_POSTER}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <span
            className="showreel__play"
            aria-hidden="true"
            data-fx="play"
            style={{ "--fx-fill": "var(--home-pink-500)", "--fx-text": "#fff" } as CSSProperties}
          >
            <svg width="28" height="28" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </span>
          <span className="sr-only">Play show reel</span>
        </button>

        <p className="showreel__hint">
          <i aria-hidden="true" />
          SCROLL TO ENLARGE
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className="reel-dialog"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
      >
        <button type="button" className="reel-dialog__close" onClick={() => setOpen(false)} aria-label="Close">
          ×
        </button>
        {open && <video src={REEL_SRC} controls autoPlay playsInline poster={REEL_POSTER} />}
      </dialog>
    </section>
  );
}

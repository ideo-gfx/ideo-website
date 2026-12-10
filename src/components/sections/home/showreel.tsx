"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { homeAssets } from "@/content/home";

import { useScrollLockedExpand } from "./use-motion";

/* PLACEHOLDER: no reel video exists yet. The poster opens a dialog that says so;
   drop the video URL into REEL_SRC when it is ready. */
const REEL_SRC = "";

export function HomeShowreel() {
  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Scrolling into the section holds the page while the reel grows to fill the
  // viewport, then releases it (see useScrollLockedExpand).
  const posterRef = useRef<HTMLButtonElement>(null);
  const grow = useScrollLockedExpand(sectionRef, posterRef);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      className={`showreel section-light ${grow >= 1 ? "is-full" : ""}`}
      style={{ "--reel-p": grow } as CSSProperties}
      aria-label="Show reel"
    >
      <div className="showreel__text marquee" aria-hidden="true">
        <div className="marquee-track" style={{ "--marquee-duration": "24s" } as CSSProperties}>
          <span>WATCH SHOW REEL&nbsp;</span>
          <span>WATCH SHOW REEL&nbsp;</span>
          <span>WATCH SHOW REEL&nbsp;</span>
          <span>WATCH SHOW REEL&nbsp;</span>
        </div>
      </div>

      <button type="button" className="showreel__poster" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <Image src={homeAssets.showreel} alt="" fill sizes="100vw" />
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

      <p className="showreel__hint" style={{ opacity: 1 - grow }}>
        <i aria-hidden="true" />
        SCROLL TO ENLARGE
      </p>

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
        {REEL_SRC ? (
          <video src={REEL_SRC} controls autoPlay playsInline poster={homeAssets.showreel} />
        ) : (
          <div className="reel-dialog__placeholder">
            <Image src={homeAssets.showreel} alt="" width={830} height={498} sizes="(max-width: 1196px) 92vw, 1100px" />
            <p>Show reel coming soon.</p>
          </div>
        )}
      </dialog>
    </section>
  );
}

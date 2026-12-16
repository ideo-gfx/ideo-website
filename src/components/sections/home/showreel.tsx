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
  const posterRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  // Stays true while the close animation runs so the video does not vanish mid-flight.
  const [mounted, setMounted] = useState(false);

  // The player grows out of the framed reel (and shrinks back into it) instead of popping in.
  useEffect(() => {
    const d = dialogRef.current;
    const poster = posterRef.current;
    if (!d || !poster) return undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    const from = () => {
      const a = poster.getBoundingClientRect();
      const b = d.getBoundingClientRect();
      return `translate(${a.left + a.width / 2 - (b.left + b.width / 2)}px, ${a.top + a.height / 2 - (b.top + b.height / 2)}px) scale(${a.width / b.width}, ${a.height / b.height})`;
    };
    let cancelled = false;
    if (open && !d.open) {
      d.showModal();
      if (!still) {
        d.animate(
          [
            { transform: from(), opacity: 0.6 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 520, easing: ease },
        );
        d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 520, easing: ease, pseudoElement: "::backdrop" });
      }
    } else if (!open && d.open) {
      if (still) {
        d.close();
        queueMicrotask(() => setMounted(false));
      } else {
        const a = d.animate(
          [
            { transform: "none", opacity: 1 },
            { transform: from(), opacity: 0 },
          ],
          {
            duration: 380,
            easing: "cubic-bezier(0.64, 0, 0.78, 0)",
            fill: "forwards",
          },
        );
        d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: "forwards", pseudoElement: "::backdrop" });
        a.finished
          .then(() => {
            if (cancelled) return;
            d.close();
            d.getAnimations({ subtree: true }).forEach((x) => x.cancel());
            setMounted(false);
          })
          .catch(() => {});
      }
    }
    return () => {
      cancelled = true;
    };
  }, [open]);

  // The framed reel autoplays with sound while on screen (poster only for reduced motion) and
  // pauses while the dialog is playing it. If the browser blocks audio before any interaction it
  // falls back to silent playback and turns sound on at the first click or key press. The speaker
  // button toggles it and remembers the visitor's choice.
  const [muted, setMuted] = useState(false);
  const wantSound = useRef(true);
  const toggleSound = () => {
    const video = loopRef.current;
    if (!video) return;
    video.muted = !video.muted;
    wantSound.current = !video.muted;
  };

  useEffect(() => {
    const video = loopRef.current;
    if (!video) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const sync = () => setMuted(video.muted);
    const unlock = (e: Event) => {
      if ((e.target as Element | null)?.closest?.(".showreel__sound")) return;
      if (wantSound.current && video.muted) {
        video.muted = false;
        if (video.paused && !open) void video.play().catch(() => {});
      }
    };
    const play = () => {
      video.muted = !wantSound.current;
      void video.play().catch(() => {
        // Sound blocked: fall back to silent autoplay until the visitor interacts.
        video.muted = true;
        void video.play().catch(() => {});
      });
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !open) play();
        else video.pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    video.addEventListener("volumechange", sync);
    const gestures = ["pointerdown", "pointerup", "click", "touchend", "keydown"] as const;
    gestures.forEach((g) => window.addEventListener(g, unlock, { passive: true }));
    return () => {
      observer.disconnect();
      video.removeEventListener("volumechange", sync);
      gestures.forEach((g) => window.removeEventListener(g, unlock));
    };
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

        <div className="showreel__frame">
          <button
            ref={posterRef}
            type="button"
            className="showreel__poster"
            onClick={() => {
              setMounted(true);
              setOpen(true);
            }}
            aria-haspopup="dialog"
          >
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
        </div>

        <button
          type="button"
          className="showreel__sound"
          aria-pressed={!muted}
          aria-label={muted ? "Turn reel sound on" : "Turn reel sound off"}
          onClick={toggleSound}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
            {muted ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
          </svg>
        </button>

        <p className="showreel__hint">
          <i aria-hidden="true" />
          SCROLL TO ENLARGE
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className="reel-dialog"
        onCancel={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
      >
        <button type="button" className="reel-dialog__close" onClick={() => setOpen(false)} aria-label="Close">
          ×
        </button>
        {mounted && <video src={REEL_SRC} controls autoPlay playsInline poster={REEL_POSTER} />}
      </dialog>
    </section>
  );
}

"use client";

/* eslint-disable @next/next/no-img-element -- small SVG icons */
import { DotRingField } from "@/components/ui";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

import { homeAssets, testimonials } from "@/content/home";

import { usePrefersReducedMotion } from "./use-motion";

const AUTOPLAY_MS = 7000;

export function HomeTestimonials() {
  const count = testimonials.length;
  const [index, setIndex] = useState(Math.floor(count / 2));
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const drag = useRef<{ x: number } | null>(null);

  const go = (i: number) => setIndex((i + count) % count);

  useEffect(() => {
    if (reduced || paused) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduced, count]);

  const onPointerDown = (e: PointerEvent) => {
    drag.current = { x: e.clientX };
  };
  const onPointerUp = (e: PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    drag.current = null;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <section
      data-theme="dark"
      className="testimonials section-dark"
      aria-roledescription="carousel"
      aria-label="Client reviews"
    >
      <DotRingField />
      <div className="home-container">
        <h2 className="testimonials__title home-heading" data-reveal>
          WHAT CLIENTS SAY. <span className="muted">IN THEIR OWN WORDS.</span>
        </h2>
      </div>

      <div
        className="tcarousel"
        tabIndex={0}
        onKeyDown={onKey}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        <ul className="tcarousel__track" style={{ "--index": index } as CSSProperties} aria-live="polite">
          {testimonials.map((t, i) => {
            const offset = i - index;
            return (
              <li
                key={t.id}
                className={`tcard ${offset === 0 ? "is-active" : ""}`}
                style={{ "--rot": `${Math.max(-2, Math.min(2, offset)) * 3}deg` } as CSSProperties}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={offset !== 0}
                onClick={() => offset !== 0 && go(i)}
              >
                <div className="tcard__top">
                  <img src={homeAssets.stars} alt="5 out of 5 stars" width={142} height={22} />
                  <img src={homeAssets.google} alt="Google review" width={29} height={30} />
                </div>
                <blockquote className="tcard__quote">{t.review}</blockquote>
                <div className="tcard__by">
                  <span className="tcard__avatar" aria-hidden="true">
                    {t.initial}
                  </span>
                  <div>
                    <p className="tcard__name">{t.name}</p>
                    <p className="tcard__date">{t.date}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="tcontrols">
        <button type="button" className="btn btn--icon" onClick={() => go(index - 1)} aria-label="Previous review">
          <img src={homeAssets.arrowLeft} alt="" width={16} height={16} />
        </button>
        <div className="tcontrols__dots">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              className={`tdot ${i === index ? "is-active" : ""}`}
              onClick={() => go(i)}
              aria-label={`Show review ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>
        <button type="button" className="btn btn--icon" onClick={() => go(index + 1)} aria-label="Next review">
          <img src={homeAssets.arrowRight} alt="" width={16} height={16} />
        </button>
      </div>
    </section>
  );
}

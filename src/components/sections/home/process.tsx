"use client";

import { DotRingField } from "@/components/ui";
import { useEffect, useRef, type CSSProperties } from "react";

import { processSteps } from "@/content/home";

/** Stacked-cards scroll motion needs room and a mouse-sized screen; everything else keeps the static row. */
const STACK_QUERY = "(min-width: 1101px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

/** Share of the scroll distance used for the cards to rise in; the rest holds the finished row on screen. */
const SPREAD_END = 0.85;

/** How far apart (in scroll progress) each card starts rising, and how long each rise takes. */
const STAGGER = 0.15;
const RISE = 0.45;

/** Time constant (ms) of the scroll smoothing; larger is floatier. */
const SMOOTH_MS = 220;

/** Pink share of each card, so the row reads as five shades from dark to brand pink. */
const SHADES = [0, 16, 34, 58, 88] as const;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
/** Ease-out with a slight overshoot, so a card dips a little past its slot and settles back (the bounce). */
const BOUNCE = 0.5;
/** Soft jelly wobble that plays out as a card settles: a damped squash and stretch, zero before and after. */
const wobble = (t: number) =>
  t <= 0.45 || t >= 1 ? 0 : Math.exp(-3.2 * (t - 0.45)) * Math.sin(((t - 0.45) / 0.55) * Math.PI * 3);
const easeBounce = (t: number) => 1 + (BOUNCE + 1) * (t - 1) ** 3 + BOUNCE * (t - 1) ** 2;

/**
 * "How we work": on wide screens the section pins while you scroll. The five cards rise in from the bottom one after
 * another, each settling into the row in its own shade from dark to brand pink (motion reference supplied by the person, 2026-12-10;
 * horizontal movement only, no per-card highlight). Below 1101px, on short screens and with reduced motion it is the static row of cards.
 */
export function HomeProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;
    const mq = window.matchMedia(STACK_QUERY);
    let raf = 0;
    // Scroll progress is eased toward its target each frame so the cards glide rather than step with the wheel.
    let shown = 0;
    let target = 0;
    let last = 0;

    const clear = () => {
      cardRefs.current.forEach((el) => {
        if (el) el.removeAttribute("style");
      });
      cardRefs.current.forEach((el, i) => {
        const s = processSteps[i];
        if (el && s) {
          el.style.setProperty("--rot", `${s.rotate}deg`);
          el.style.setProperty("--offset", `${s.offset}px`);
          el.style.setProperty("--reveal-index", String(i));
        }
      });
    };

    const measure = () => {
      const rect = track.getBoundingClientRect();
      const distance = track.offsetHeight - window.innerHeight;
      return distance > 0 ? clamp01(-rect.top / distance) : 0;
    };

    const render = (p: number) => {
      const q = p / SPREAD_END;

      cardRefs.current.forEach((el, i) => {
        const step = processSteps[i];
        if (!el || !step) return;
        // Each card rises from below the stage in turn, then rests in its slot in the row.
        const t = easeBounce(clamp01((q - i * STAGGER) / RISE));
        el.style.rotate = `${step.rotate * (1 + (1 - t) * 0.8)}deg`;
        const w = wobble(clamp01((q - i * STAGGER) / RISE)) * 0.038;
        el.style.translate = `0 calc(${1 - t} * 105vh)`;
        el.style.scale = `${1 + w} ${1 - w}`;
        el.style.transformOrigin = "50% 100%";
        el.style.zIndex = String(i + 1);
        el.style.backgroundColor = `color-mix(in srgb, var(--home-pink-500) ${SHADES[i] ?? 0}%, var(--home-surface-card-dark))`;
      });
    };

    const tick = (now: number) => {
      raf = 0;
      target = measure();
      const dt = Math.min(64, last ? now - last : 16);
      last = now;
      shown += (target - shown) * (1 - Math.exp(-dt / SMOOTH_MS));
      if (Math.abs(target - shown) < 0.0004) shown = target;
      render(shown);
      if (shown !== target) raf = requestAnimationFrame(tick);
      else last = 0;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const snap = () => {
      target = measure();
      shown = target;
      render(shown);
    };

    const apply = () => {
      if (mq.matches) {
        section.dataset.stack = "on";
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", snap);
        snap();
      } else {
        delete section.dataset.stack;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", snap);
        clear();
      }
    };

    apply();
    mq.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", snap);
      if (raf) cancelAnimationFrame(raf);
      delete section.dataset.stack;
    };
  }, []);

  return (
    <section ref={sectionRef} data-theme="dark" className="process section-dark">
      <div ref={trackRef} className="process__track">
        <div className="process__sticky">
          <DotRingField />
          <div className="home-container">
            <h2 className="process__title home-heading" data-reveal>
              HOW WE WORK.
            </h2>
            <ol className="process__cards">
              {processSteps.map((s, i) => (
                <li
                  key={s.title}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="pcard"
                  style={
                    { "--rot": `${s.rotate}deg`, "--offset": `${s.offset}px`, "--reveal-index": i } as CSSProperties
                  }
                  data-reveal
                  tabIndex={0}
                >
                  <span className="pcard__num">{i + 1}.</span>
                  <div>
                    <h3 className="pcard__title">{s.title}</h3>
                    <p className="pcard__text">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

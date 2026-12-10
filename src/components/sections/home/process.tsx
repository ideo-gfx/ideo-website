"use client";

import { DotRingField } from "@/components/ui";
import { useEffect, useRef, type CSSProperties } from "react";

import { processSteps } from "@/content/home";

/** Stacked-cards scroll motion needs room and a mouse-sized screen; everything else keeps the static row. */
const STACK_QUERY = "(min-width: 1101px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

/** Share of the scroll distance used to fan the stacked cards out; the rest holds the finished row on screen. */
const SPREAD_END = 0.7;

/** Pink share of each card, so the row reads as five shades from dark to brand pink. */
const SHADES = [0, 16, 34, 58, 88] as const;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * "How we work": on wide screens the section pins while you scroll. The five cards start stacked and tilted in the
 * middle, fan out into a row, each in its own shade from dark to brand pink (motion reference supplied by the person, 2026-12-10;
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

    const update = () => {
      raf = 0;
      const rect = track.getBoundingClientRect();
      const distance = track.offsetHeight - window.innerHeight;
      const p = distance > 0 ? clamp01(-rect.top / distance) : 0;
      const mid = (processSteps.length - 1) / 2;

      cardRefs.current.forEach((el, i) => {
        const step = processSteps[i];
        if (!el || !step) return;
        // Outer cards leave the stack first, so the row opens from the middle outwards.
        const delay = (Math.abs(i - mid) / mid) * 0.2;
        const spread = ease(clamp01((p / SPREAD_END - (0.2 - delay)) / 0.8));
        const stackedRot = step.rotate * 1.6;
        el.style.rotate = `${stackedRot + (step.rotate - stackedRot) * spread}deg`;
        el.style.translate = `calc(${(mid - i) * (1 - spread)} * (100% + 14px)) 0`;
        el.style.zIndex = String(processSteps.length - Math.round(Math.abs(i - mid)));
        el.style.backgroundColor = `color-mix(in srgb, var(--home-pink-500) ${SHADES[i] ?? 0}%, var(--home-surface-card-dark))`;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const apply = () => {
      if (mq.matches) {
        section.dataset.stack = "on";
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        update();
      } else {
        delete section.dataset.stack;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        clear();
      }
    };

    apply();
    mq.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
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

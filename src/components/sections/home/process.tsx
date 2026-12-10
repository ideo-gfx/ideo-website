"use client";

import { DotRingField } from "@/components/ui";
import { useEffect, useRef, type CSSProperties } from "react";

import { processSteps } from "@/content/home";

/** Stacked-cards scroll motion needs room and a mouse-sized screen; everything else keeps the static row. */
const STACK_QUERY = "(min-width: 1101px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

/** Share of the scroll distance used to fan the stacked cards out before the highlight starts. */
const SPREAD_END = 0.22;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * "How we work": on wide screens the section pins while you scroll. The five cards start stacked and tilted in the
 * middle, fan out into a row, then each step lights up in brand pink in turn (motion reference supplied by the
 * person, 2026-12-10). Below 1101px, on short screens and with reduced motion it is the static row of cards.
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
      const spread = ease(clamp01(p / SPREAD_END));
      const active = clamp01((p - SPREAD_END) / (1 - SPREAD_END)) * (processSteps.length - 1);
      const started = p > SPREAD_END ? 1 : 0;

      cardRefs.current.forEach((el, i) => {
        const step = processSteps[i];
        if (!el || !step) return;
        const w = started ? ease(clamp01(1 - Math.abs(i - active))) : 0;
        const mid = (processSteps.length - 1) / 2;
        const rot = step.rotate * (1 - w);
        const stackedRot = step.rotate * 1.6;
        const r = stackedRot + (rot - stackedRot) * spread;
        const tx = (mid - i) * (1 - spread);
        el.style.rotate = `${r}deg`;
        el.style.translate = `calc(${tx} * (100% + 14px)) ${-w * 18}px`;
        el.style.scale = String(1 + w * 0.06);
        el.style.zIndex = String(Math.round(w * 10) + (spread < 1 ? i : 0));
        el.style.backgroundColor = `color-mix(in srgb, var(--home-pink-500) ${Math.round(w * 100)}%, var(--home-surface-card-dark))`;
        el.style.boxShadow = `0 ${14 + w * 14}px ${20 + w * 20}px rgba(0, 0, 0, ${0.47 + w * 0.08})`;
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

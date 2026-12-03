"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { Button } from "@/components/ui";
import { homeAssets, homeServiceCategories as categories } from "@/content/home";

import { usePrefersReducedMotion } from "./use-motion";

const AUTOPLAY_MS = 6000;

/** "What We Do" tabbed services panel with autoplay progress bars. */
export function HomeServices() {
  const [cat, setCat] = useState(0);
  const [svc, setSvc] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const reduced = usePrefersReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const category = categories[cat];
  const autoplay = !reduced && inView;

  // Only autoplay while the panel is on screen.
  useEffect(() => {
    const el = panelRef.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const selectCat = (i: number) => {
    setCat(i);
    setSvc(0);
  };

  const advance = () => {
    if (svc < category.services.length - 1) setSvc(svc + 1);
    else selectCat((cat + 1) % categories.length);
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = categories.length;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (cat + 1) % n;
    if (e.key === "ArrowLeft") next = (cat - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next !== null) {
      e.preventDefault();
      selectCat(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section id="services" data-theme="dark" className="services section-dark">
      <div className="home-container">
        <h2 className="services__title home-heading" data-reveal>
          What We Do.{" "}
          <span className="muted">
            From shaping an idea to improving an existing product, we help businesses create digital experiences that
            are useful, intuitive, and visually distinctive.
          </span>
        </h2>

        <div
          ref={panelRef}
          data-theme="light"
          className="svc-panel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          data-reveal
        >
          <div className="svc-tabs" role="tablist" aria-label="Service categories">
            {categories.map((c, i) => (
              <button
                key={c.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`svc-tab-${c.id}`}
                aria-selected={i === cat}
                aria-controls="svc-tabpanel"
                tabIndex={i === cat ? 0 : -1}
                className={`svc-tab ${i === cat ? "is-active" : ""}`}
                onClick={() => selectCat(i)}
                onKeyDown={onTabKey}
              >
                <span className="svc-tab__label">{c.label}</span>
                <span className="svc-tab__num">0{i + 1}</span>
              </button>
            ))}
          </div>

          <div className="svc-body" id="svc-tabpanel" role="tabpanel" aria-labelledby={`svc-tab-${category.id}`}>
            <div className="svc-body__left">
              <div className="svc-progress" aria-hidden="true">
                {category.services.map((s, i) => (
                  <button
                    key={s.name}
                    type="button"
                    tabIndex={-1}
                    className="svc-progress__bar"
                    onClick={() => setSvc(i)}
                  >
                    <span
                      key={`${cat}-${svc}`}
                      className={`svc-progress__fill ${i < svc ? "is-done" : ""} ${i === svc ? "is-current" : ""}`}
                      style={{
                        animationDuration: `${AUTOPLAY_MS}ms`,
                        animationPlayState: autoplay && !paused ? "running" : "paused",
                        ...(autoplay ? {} : i === svc ? { animation: "none", width: "100%" } : {}),
                      }}
                      onAnimationEnd={i === svc ? advance : undefined}
                    />
                  </button>
                ))}
              </div>

              <ul className="svc-list">
                {category.services.map((s, i) =>
                  i === svc ? (
                    <li key={s.name} className="svc-card">
                      <h3 className="svc-card__name">{s.name.toUpperCase()}</h3>
                      <p className="svc-card__desc">{s.description}</p>
                      <Button href="/contact" variant="secondary">
                        Book an intro call
                        {/* eslint-disable-next-line @next/next/no-img-element -- 16px SVG icon */}
                        <img src={homeAssets.moveRight} alt="" width={16} height={16} />
                      </Button>
                    </li>
                  ) : (
                    <li key={s.name}>
                      <button
                        type="button"
                        className="svc-chip"
                        onClick={() => setSvc(i)}
                        aria-label={`Show ${s.name}`}
                      >
                        <span>{s.name.toUpperCase()}</span>
                        <span className="svc-chip__plus">
                          {/* eslint-disable-next-line @next/next/no-img-element -- 16px SVG icon */}
                          <img src={homeAssets.plus} alt="" width={16} height={16} />
                        </span>
                      </button>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="svc-body__media">
              {/* Only one service image exists in the design; reused for every category. */}
              <Image
                key={`${cat}-${svc}`}
                src={homeAssets.services}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                className="svc-body__img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { CSSProperties } from "react";

import { Button } from "@/components/ui";
import { pricingPlans } from "@/content/home";

export function HomePricing() {
  return (
    <section id="pricing" data-theme="light" className="pricing">
      <div className="home-container">
        <h2 className="pricing__title home-heading" data-reveal>
          BUILD YOUR
          <br />
          PRICE.
        </h2>
        <div className="pricing__grid">
          {pricingPlans.map((p, i) => (
            <article
              key={p.label}
              className="price-card"
              style={{ background: p.tone, "--reveal-index": i } as CSSProperties}
              data-reveal
            >
              <p className="price-card__label">{p.label}</p>
              <p className="price-card__price">{p.price}</p>
              <p className="price-card__per">per month</p>
              <ul className="price-card__features">
                {p.features.map((f) => (
                  <li key={f}>
                    <span aria-hidden="true">✓</span> {f}
                  </li>
                ))}
              </ul>
              {p.meter != null && (
                <div className="price-card__meter" role="img" aria-label={`Capacity ${p.meter}% booked`}>
                  <span style={{ "--meter": `${p.meter}%` } as CSSProperties} />
                </div>
              )}
              {p.note && <p className="price-card__note">{p.note}</p>}
              <Button href="/contact" className="price-card__cta">
                Choose {p.label.split("·").pop()?.trim()}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

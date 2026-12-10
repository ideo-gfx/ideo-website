import { DotRingField } from "@/components/ui";
import type { CSSProperties } from "react";

import { processSteps } from "@/content/home";

export function HomeProcess() {
  return (
    <section data-theme="dark" className="process section-dark">
      <DotRingField />
      <div className="home-container">
        <h2 className="process__title home-heading" data-reveal>
          HOW WE WORK.
        </h2>
        <ol className="process__cards">
          {processSteps.map((s, i) => (
            <li
              key={s.title}
              className="pcard"
              style={{ "--rot": `${s.rotate}deg`, "--offset": `${s.offset}px`, "--reveal-index": i } as CSSProperties}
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
    </section>
  );
}

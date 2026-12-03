import Image from "next/image";

import { homeAssets } from "@/content/home";

export function HomeFeature() {
  return (
    <section data-theme="light" className="feature section-light">
      <div className="home-container feature__inner">
        <h2 className="feature__title" data-reveal>
          ONE CREATIVE PARTNER. <span className="muted">A CLEARER DIGITAL EXPERIENCE.</span>
        </h2>
        <div className="feature__media" data-reveal>
          <Image
            src={homeAssets.feature}
            alt="IDEO brand collateral celebrating 100 projects"
            fill
            sizes="(max-width: 1504px) 100vw, 1440px"
          />
        </div>
        <p className="feature__body" data-reveal>
          Great digital products bring strategy, design, and usability together. At IDEO Graphics, we work closely with
          you to understand your goals, your audience, and the challenges your product needs to solve. We turn those
          insights into clear, consistent, and engaging digital experiences.
        </p>
      </div>
    </section>
  );
}

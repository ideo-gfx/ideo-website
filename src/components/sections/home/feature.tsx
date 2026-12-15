import { FeatureVideo } from "./feature-video";

export function HomeFeature() {
  return (
    <section data-theme="light" className="feature section-light">
      <div className="home-container feature__inner">
        <h2 className="feature__title">
          ONE CREATIVE PARTNER. <span className="muted">A CLEARER DIGITAL EXPERIENCE.</span>
        </h2>
        <div className="feature__media">
          <FeatureVideo src="/video/ideo-showreel-wide.mp4" poster="/video/ideo-showreel-wide-poster.jpg" />
        </div>
        <p className="feature__body">
          Great digital products bring strategy, design, and usability together. At IDEO Graphics, we work closely with
          you to understand your goals, your audience, and the challenges your product needs to solve. We turn those
          insights into clear, consistent, and engaging digital experiences.
        </p>
      </div>
    </section>
  );
}

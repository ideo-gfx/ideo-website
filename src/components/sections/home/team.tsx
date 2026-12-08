/* eslint-disable @next/next/no-img-element -- decorative SVG glow */
import Image from "next/image";
import type { CSSProperties } from "react";

import { Button } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { homeAssets, team } from "@/content/home";

export function HomeTeam() {
  return (
    <section id="team" data-theme="dark" className="team section-dark">
      <div className="home-container">
        <div className="team__head" data-reveal>
          <h2 className="home-heading">
            YOU TALK TO THE PEOPLE
            <br />
            WHO MAKE IT.
          </h2>
          <p className="team__lead">
            We combine design, analysis, and creativity to turn business goals and user needs into meaningful digital
            solutions.
          </p>
        </div>
        <div className="team__grid">
          {team.map((m, i) => (
            <figure key={i} className="member" style={{ "--reveal-index": i } as CSSProperties} data-reveal>
              <div className="member__photo">
                <Image
                  src={m.img}
                  alt={`${m.name}, ${m.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  style={{ objectPosition: m.position ?? "center top" }}
                />
              </div>
              <img src={homeAssets.teamGlow} alt="" className="member__glow" aria-hidden="true" />
              <figcaption className="member__caption">
                <span className="member__name">{m.name}</span>
                <span className="member__role">{m.role}</span>
              </figcaption>
            </figure>
          ))}
          <div className="careers" style={{ "--reveal-index": team.length } as CSSProperties} data-reveal>
            <p className="careers__eyebrow">/ / HIRING</p>
            <h3 className="careers__title">EXPLORE CAREERS</h3>
            <p className="careers__text">
              Love building as much as coming up with ideas?
              <br />
              We&rsquo;re growing and looking for makers who can do both. Send us your work, not a cover letter.
            </p>
            <Button href={`mailto:${siteConfig.contact.email}?subject=Careers%20at%20IDEO`} size="lg">
              Mail to us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

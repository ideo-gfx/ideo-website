import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { Button, DotRingField } from "@/components/ui";
import { homeProjects, workCursorLabel, type HomeProject } from "@/content/home";

import { WorkCursorArea } from "./work-cursor";

/* Case studies for these projects are not built yet, so every card opens the Work listing. */
function ProjectCard({ p, order }: { p: HomeProject; order: number }) {
  const image = (
    <Image
      src={p.img}
      alt=""
      fill
      sizes={`(max-width: 760px) 100vw, ${Math.round((p.w / 1438) * 100)}vw`}
      style={p.fit ? { objectFit: p.fit } : undefined}
    />
  );
  return (
    <Link href="/work" className="project" style={{ "--w": p.w, order } as CSSProperties} data-reveal>
      <div
        className={`project__media ${p.inset ? "project__media--inset" : ""}`}
        style={{ aspectRatio: p.ratio, background: p.bg ?? "#262626" }}
      >
        {p.inset ? <span className="project__inset">{image}</span> : image}
        <span className="project__cta" aria-hidden="true">
          {workCursorLabel} ↗
        </span>
      </div>
      <div className="project__meta">
        <h3 className="project__title">{p.title}</h3>
        <p className="project__tags">{p.tags}</p>
      </div>
    </Link>
  );
}

export function HomeWorks() {
  const left = homeProjects.filter((p) => p.col === "left");
  const right = homeProjects.filter((p) => p.col === "right");
  return (
    <section id="work" data-theme="dark" className="works section-dark">
      <DotRingField />
      <div className="home-container works__inner">
        <h2 className="works__title home-heading" data-reveal>
          Selected Work.{" "}
          <span className="muted">
            Explore a selection of digital design work, product interfaces, and brand experiences shaped by different
            goals and user needs
          </span>
        </h2>
        <WorkCursorArea>
          <div className="works__grid">
            <div className="works__col works__col--left">
              {left.map((p) => (
                <ProjectCard key={p.title} p={p} order={homeProjects.indexOf(p)} />
              ))}
            </div>
            <div className="works__col works__col--right">
              {right.map((p) => (
                <ProjectCard key={p.title} p={p} order={homeProjects.indexOf(p)} />
              ))}
            </div>
          </div>
        </WorkCursorArea>
        <Button href="/work" variant="secondary" size="lg">
          View all cases
        </Button>
      </div>
    </section>
  );
}

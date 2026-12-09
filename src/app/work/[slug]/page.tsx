import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";

import { SiteShell } from "@/components/layout/site-shell";
import { CtaBanner } from "@/components/sections";
import { CaseDisciplines, CaseHeader, CaseImage, CaseStory, NextCase } from "@/components/sections/case-study";
import { siteConfig } from "@/config/site";
import { getNextCase, getProject, projects } from "@/content/projects";
import { ctaBanner } from "@/content/services";

/* Identity frame proportion from Figma (1440.867 x 705.698), the same at every breakpoint. */
const IDENTITY_ASPECT = "1440.867 / 705.698";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const client = project.client.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `${client} Case Study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

/**
 * Work details (case study) page, built from Figma 527:31184 (1920),
 * 529:18844 (951), 529:18644 (768) and 529:18708 (375).
 */
export default async function WorkDetailsPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <SiteShell>
      <article data-theme="dark" className="bg-neutral-900">
        <div className="container-content flex flex-col gap-(--case-gap) pt-(--case-pt) pb-(--case-gap)">
          <div className="flex flex-col gap-(--case-media-gap)">
            <CaseHeader {...project} />
            <CaseImage image={project.identityImage} aspect={IDENTITY_ASPECT} radius="case" preload />
          </div>
          <CaseDisciplines items={project.disciplines} />
          <div className="flex flex-col gap-(--case-story-gap)">
            {project.story.map(({ block, image }, index) => (
              <Fragment key={block.title}>
                <CaseStory index={index + 1} {...block} />
                {image && <CaseImage image={image} aspect={image.frame} radius="3xl" />}
              </Fragment>
            ))}
          </div>
        </div>
      </article>

      <NextCase project={getNextCase(project)} allCasesHref="/work" />

      <CtaBanner
        {...ctaBanner}
        secondaryAction={{ ...ctaBanner.secondaryAction, href: `mailto:${siteConfig.contact.email}` }}
      />
    </SiteShell>
  );
}

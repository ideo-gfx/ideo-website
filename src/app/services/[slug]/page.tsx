import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteShell } from "@/components/layout/site-shell";
import { CtaBanner, PageHero, ServicesMarquee } from "@/components/sections";
import { ProcessSteps, RelatedServices, ServiceOverview } from "@/components/sections/service-detail";
import { siteConfig } from "@/config/site";
import { getServiceDetail, serviceCta, serviceDetails } from "@/content/service-details";
import { marqueeItems } from "@/content/services";

type Props = { params: Promise<{ slug: string }> };

/** Builds each service detail page; any other slug falls through to notFound(). */
export function generateStaticParams() {
  return serviceDetails.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const detail = getServiceDetail((await params).slug);
  if (!detail) return {};
  return {
    title: detail.meta.title,
    description: detail.meta.description,
    alternates: { canonical: `/services/${detail.slug}` },
  };
}

/** Service detail page, one of Design, Build, Branding, Marketing (layout: Figma 529:17909, 529:18910, 529:19029). */
export default async function ServiceDetailPage({ params }: Props) {
  const detail = getServiceDetail((await params).slug);
  if (!detail) notFound();

  return (
    <SiteShell>
      <PageHero breadcrumb={detail.breadcrumb} {...detail.hero} />
      <ServicesMarquee items={marqueeItems} />
      <ServiceOverview {...detail.overview} />
      <ProcessSteps {...detail.process} />
      <RelatedServices {...detail.related} />
      <CtaBanner
        {...serviceCta}
        wrapTitle
        secondaryAction={{ ...serviceCta.secondaryAction, href: `mailto:${siteConfig.contact.email}` }}
      />
    </SiteShell>
  );
}

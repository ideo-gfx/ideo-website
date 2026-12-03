import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";
import { privacyPolicy } from "@/content/privacy-policy";
import { terms } from "@/content/terms";
import { serviceDetails } from "@/content/service-details";

/** Add each page here as it is built. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/services`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/work`, changeFrequency: "monthly", priority: 0.7 },
    ...projects.map((project) => ({
      url: `${siteConfig.url}/work/${project.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    // Listed once the draft notice is removed and the page becomes indexable.
    ...(privacyPolicy.draft
      ? []
      : [{ url: `${siteConfig.url}/privacy-policy`, changeFrequency: "yearly" as const, priority: 0.2 }]),
    ...(terms.draft ? [] : [{ url: `${siteConfig.url}/terms`, changeFrequency: "yearly" as const, priority: 0.2 }]),
    ...serviceDetails.map(({ slug }) => ({
      url: `${siteConfig.url}/services/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${siteConfig.url}/contact`, changeFrequency: "yearly", priority: 0.7 },
  ];
}

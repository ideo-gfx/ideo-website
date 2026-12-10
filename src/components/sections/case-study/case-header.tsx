import { Button, Tag } from "@/components/ui";
import type { Project } from "@/types/content";

type Props = Pick<Project, "title" | "client" | "year" | "summary" | "services" | "website">;

/*
 * Project header (527:31185). Stacked below 951px; from 951 the title sits
 * in a left column and the details on the right, as in the 951 and 1920 frames.
 */
export function CaseHeader({ title, client, year, summary, services, website }: Props) {
  return (
    <header className="flex flex-col gap-(--case-title-gap) fold:flex-row fold:items-start">
      <h1 className="text-(length:--case-title-fs) leading-(--case-title-lh) font-bold whitespace-pre-line text-neutral-50 fold:w-(--case-title-col) fold:shrink-0 2xl:whitespace-pre">
        {title}
      </h1>

      <div className="flex min-w-0 flex-1 flex-col gap-(--case-cta-gap)">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-(--case-summary-gap)">
            <p className="text-(length:--case-summary-fs) leading-(--case-summary-lh) text-neutral-350">{summary}</p>
            <ul aria-label="Services" className="flex flex-wrap content-start gap-2 text-neutral-350 2xl:h-20">
              {services.map((service) => (
                <Tag key={service}>{service}</Tag>
              ))}
            </ul>
          </div>
          <p className="text-sm text-neutral-350 2xl:leading-[1.3125rem] 2xl:tracking-[2px]">
            {client} · {year}
          </p>
        </div>

        {website && (
          <Button
            href={website.href}
            size="lg"
            className="self-start"
            {...(website.external && { target: "_blank", rel: "noopener noreferrer" })}
          >
            {website.label}
          </Button>
        )}
      </div>
    </header>
  );
}

import type { CaseDiscipline } from "@/types/content";

/*
 * Project disciplines (527:31201): a row between two #404040 rules.
 * Mobile stacks the three items; from 768 they sit in three equal columns.
 */
export function CaseDisciplines({ items }: { items: CaseDiscipline[] }) {
  return (
    <ul className="flex flex-col gap-8 border-y border-neutral-700 pt-(--case-disc-pt) pb-(--case-disc-pb) md:grid md:grid-cols-3 md:gap-(--case-disc-col-gap)">
      {items.map((item) => (
        <li key={item.title} className="flex flex-col gap-(--case-disc-gap)">
          <p className="text-(length:--case-disc-fs) leading-(--case-disc-lh) font-medium text-neutral-50 2xl:whitespace-nowrap">
            {item.title}
          </p>
          <p className="text-sm text-neutral-350 2xl:text-md">{item.label}</p>
        </li>
      ))}
    </ul>
  );
}

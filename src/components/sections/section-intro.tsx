import { Eyebrow } from "@/components/ui";

type SectionIntroProps = {
  id?: string;
  eyebrow: string;
  titleLines: readonly string[];
  description: string;
};

/** Services Introduction (852:56909): eyebrow, H2 and a side paragraph (below the H2 on tablet and mobile). */
export function SectionIntro({ id, eyebrow, titleLines, description }: SectionIntroProps) {
  return (
    <div className="flex flex-col gap-8 lg:gap-[1.875rem]">
      <Eyebrow>{eyebrow}</Eyebrow>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-10">
        <h2 id={id} className="text-h2 font-medium lg:flex-1">
          {titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="text-md lg:w-90 lg:shrink-0 lg:text-xl">{description}</p>
      </div>
    </div>
  );
}

/* eslint-disable @next/next/no-img-element -- 48px static SVG icons */
import type { AchievementIcon, achievements } from "@/content/about";

type AchievementsProps = typeof achievements;

/**
 * Achievements (993:27944) with the "Stats Cards" component (44:4581).
 * Mobile: stacked cards; tablet: three across; desktop: 440 x 322 cards that
 * flip on hover to the back face (Figma: On hover -> Web View Back, smart
 * animate 350ms). Touch screens and smaller widths show the front only.
 */
export function Achievements({ title, backText, items }: AchievementsProps) {
  return (
    <section
      data-theme="light"
      aria-labelledby="achievements-title"
      className="bg-surface py-(--about-section-y) text-fg lg:py-[clamp(5rem,calc(5rem+14*(100vw-64rem)/896),5.875rem)]"
    >
      <div className="container-content flex flex-col gap-8 lg:gap-[2.625rem]">
        <h2 id="achievements-title" className="text-about-h2 font-medium lg:w-250 lg:max-w-full">
          {title}
        </h2>

        <ul className="flex flex-col gap-6 md:flex-row lg:gap-[4.17%]">
          {items.map((item) => (
            <li key={item.label} className="group/stat md:flex-1 lg:aspect-[440/322] lg:perspective-[80rem]">
              <div className="relative h-full transition-transform duration-350 ease-(--ease-in-out) transform-3d lg:drop-shadow-[0_4px_4px_rgb(0_0_0/0.06)] lg:[@media(hover:hover)]:group-hover/stat:rotate-y-180">
                <StatFace icon={item.icon}>
                  <p className="text-5xl font-bold text-neutral-900 lg:text-6xl">{item.value}</p>
                  <p className="text-md text-neutral-600">{item.label}</p>
                </StatFace>
                <StatFace icon="users" back>
                  <p className="text-md text-neutral-600">{backText}</p>
                </StatFace>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function StatFace({
  icon,
  back,
  children,
}: {
  icon: AchievementIcon | "users";
  back?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={
        back
          ? "absolute inset-0 hidden rotate-y-180 flex-col justify-between rounded-3xl bg-white p-7.5 backface-hidden lg:flex"
          : "flex h-full flex-col gap-8 rounded-3xl bg-white p-6 backface-hidden md:p-5 lg:justify-center lg:gap-[7.4375rem] lg:p-7.5"
      }
    >
      <img src={`/images/about/icons/${icon}.svg`} alt="" width={48} height={48} className="size-12" />
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

/* eslint-disable @next/next/no-img-element -- 48px static SVG icons */
import type { achievements } from "@/content/about";

type AchievementsProps = typeof achievements;

/**
 * Achievements (993:27944) with the "Stats Cards" component (44:4581).
 * Mobile: stacked cards; tablet: three across; desktop: 440 x 322 cards.
 * The Figma hover flip to a back face was removed on request (2026-12-10).
 */
export function Achievements({ title, items }: AchievementsProps) {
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
            <li key={item.label} className="md:flex-1 lg:aspect-[440/322]">
              <div className="flex h-full flex-col gap-8 rounded-3xl bg-white p-6 md:p-5 lg:justify-center lg:gap-[7.4375rem] lg:p-7.5 lg:drop-shadow-[0_4px_4px_rgb(0_0_0/0.06)]">
                <img src={`/images/about/icons/${item.icon}.svg`} alt="" width={48} height={48} className="size-12" />
                <div className="flex flex-col gap-3">
                  <p className="text-5xl font-bold text-neutral-900 lg:text-6xl">{item.value}</p>
                  <p className="text-md text-neutral-600">{item.label}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

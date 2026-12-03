import type { WorkCard as WorkCardData } from "@/types/content";

import { InfiniteCanvas } from "./infinite-canvas";

/**
 * Below 1024px: the three "Portfolio Column"s of small cards (375 529:18557,
 * 466 529:18579, 768 529:18603, 951 529:18623) as an endless canvas. The
 * middle column is centred, the side columns are one `--work-col-step` away,
 * and each column starts `--work-col-stagger` lower than the one to its left.
 * Rows are `--work-pitch` apart (card height + gap).
 */
export function WorkColumns({ columns }: { columns: WorkCardData[][] }) {
  const rows = Math.max(...columns.map((cards) => cards.length));

  return (
    <InfiniteCanvas
      className="lg:hidden"
      sizes="(min-width: 480px) 273px, 248px"
      tileWidth={`calc(${columns.length} * var(--work-col-step))`}
      tileHeight={`calc(${rows} * var(--work-pitch))`}
      slots={columns.flatMap((cards, column) =>
        cards.map((card, row) => ({
          card,
          left: `calc(50% - var(--work-card-w) / 2 + ${column - 1} * var(--work-col-step))`,
          top: `calc(var(--work-col-top) + ${column} * var(--work-col-stagger) + ${row} * var(--work-pitch))`,
          /* Load reveal: middle column first, then down and outward. */
          delay: Math.abs(column - 1) * 90 + row * 110,
        })),
      )}
    />
  );
}

/*
 * Services marquee (173:11515): one line of labels separated by small
 * diamonds, scrolling left in a 63.15s loop. The list is rendered twice so the
 * loop is seamless; the copy is hidden from assistive technology. Motion stops
 * on hover and when the user prefers reduced motion.
 */
export function ServicesMarquee({ items }: { items: readonly string[] }) {
  return (
    <div className="overflow-hidden border-y border-marquee-border bg-marquee-bg">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <MarqueeList items={items} />
        <MarqueeList items={items} hidden />
      </div>
    </div>
  );
}

function MarqueeList({ items, hidden }: { items: readonly string[]; hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-11 py-3 pr-11">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-11">
          <span className="text-md font-bold whitespace-nowrap text-marquee-text">{item}</span>
          <span aria-hidden className="size-1.5 rotate-45 bg-marquee-dot" />
        </li>
      ))}
    </ul>
  );
}

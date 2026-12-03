/* eslint-disable @next/next/no-img-element -- small static SVG logos; next/image adds nothing here */
import type { clientLogos } from "@/content/about";

type ClientLogosProps = typeof clientLogos;

/**
 * "Clients and brands" (993:27915) with the Clients marquee (531:42485):
 * "TRUSTED BY", a 32px divider and the logo strip scrolling left in a 48.24s
 * loop, fading out towards the right edge. The list is rendered twice for a
 * seamless loop; the copy is hidden from assistive technology.
 */
export function ClientLogos({ title, label, logos }: ClientLogosProps) {
  return (
    <section data-theme="light" aria-labelledby="clients-title" className="bg-surface text-fg">
      <div className="container-content flex flex-col gap-6 pt-6 pb-12 md:pt-10 md:pb-20 lg:gap-8 lg:py-10">
        <h2 id="clients-title" className="text-title font-medium md:text-4xl lg:w-250 lg:max-w-full">
          {title}
        </h2>

        <div className="relative flex h-16 items-center overflow-hidden">
          <p className="w-20.5 shrink-0 text-right text-xs font-medium">{label}</p>
          <span aria-hidden className="mx-6 h-8 w-px shrink-0 bg-neutral-350" />
          <div className="relative h-16 min-w-0 flex-1 overflow-hidden">
            <div className="flex w-max animate-logo-marquee">
              <LogoList logos={logos} />
              <LogoList logos={logos} hidden />
            </div>
          </div>
          {/* Figma: fade from 59.97% (transparent) to 90% (#F1F2FC) across the whole strip */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-full bg-linear-to-r from-transparent from-60% to-surface to-90%"
          />
        </div>
      </div>
    </section>
  );
}

function LogoList({ logos, hidden }: { logos: ClientLogosProps["logos"]; hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-17 pr-17">
      {logos.map((logo) => (
        <li key={logo.name} className="h-16 w-[5.8rem] shrink-0">
          <img src={logo.src} alt={hidden ? "" : logo.name} width={93} height={64} className="h-16 w-[5.8rem]" />
        </li>
      ))}
    </ul>
  );
}

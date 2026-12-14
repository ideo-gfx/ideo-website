import { Button } from "@/components/ui";

type CtaBannerProps = {
  title: string;
  description: { desktop: string; compact: string };
  primaryAction: { label: string; href: string };
  secondaryAction: { label: string; href: string };
  /** Let a long title wrap on desktop instead of staying on one line. */
  wrapTitle?: boolean;
};

/** "Let's talk" banner (132:2074), shared by most pages. */
export function CtaBanner({ title, description, primaryAction, secondaryAction, wrapTitle }: CtaBannerProps) {
  return (
    <section data-theme="light" className="bg-surface py-section text-fg lg:pb-12">
      <div className="container-content flex flex-col items-center gap-8 text-center lg:gap-[2.875rem]">
        <div className="flex flex-col items-center gap-8 lg:gap-1.5">
          <h2 className={wrapTitle ? "text-cta font-medium text-balance" : "text-cta font-medium lg:whitespace-nowrap"}>
            {title}
          </h2>
          <p className="text-md font-medium lg:text-sm">
            <span className="lg:hidden">{description.compact}</span>
            <span className="hidden lg:inline">{description.desktop}</span>
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-3">
          <Button href={primaryAction.href} size="lg" className="h-14 px-8 py-0 text-xl">
            {primaryAction.label}
          </Button>
          <Button href={secondaryAction.href} variant="secondary" size="lg" className="h-14 px-8 py-0 text-xl">
            {secondaryAction.label}
          </Button>
        </div>
      </div>
    </section>
  );
}

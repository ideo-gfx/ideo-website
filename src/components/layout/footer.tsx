import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons";
import { DotBlob } from "@/components/ui/dot-blob";
import { siteConfig } from "@/config/site";
import { footerPages, footerSocial, legalLinks } from "@/content/navigation";
import { cn } from "@/lib/cn";

const { contact } = siteConfig;

const address = `${contact.address.street}, ${contact.address.locality}, ${contact.address.region} ${contact.address.postalCode}`;

/*
 * Footer from the Desktop / Tablet / Mobile footer frames. Desktop shows the
 * 3D graphic on the right with a slight wobble; tablet and mobile omit it.
 */
export function Footer() {
  return (
    <footer data-theme="light" className="overflow-x-clip bg-surface text-fg">
      <div className="container-content flex flex-col gap-10 py-section lg:flex-row lg:items-start lg:justify-between lg:pt-[5.1875rem] lg:pb-[6.4375rem]">
        <div className="flex flex-col gap-10 lg:min-h-[23.625rem] lg:w-[57.4375rem] lg:max-w-full lg:justify-between">
          <div className="flex flex-col gap-10 lg:flex-row lg:gap-[7.8125rem]">
            <div className="flex gap-8 lg:contents">
              <FooterColumn title="Pages" className="flex-1 lg:flex-none">
                {footerPages.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="group relative inline-flex items-center">
                      <HoverLabel arrow>{link.label}</HoverLabel>
                    </Link>
                  </li>
                ))}
              </FooterColumn>
              <FooterColumn title="Follow us" className="flex-1 lg:flex-none">
                {footerSocial.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center"
                      >
                        <HoverLabel arrow>{link.label}</HoverLabel>
                      </a>
                    ) : (
                      link.label
                    )}
                  </li>
                ))}
              </FooterColumn>
            </div>

            <div className="flex flex-col gap-5 lg:flex-1 lg:gap-10">
              <h2 className="text-sm font-regular text-fg-muted lg:text-xs">
                <span className="lg:hidden">Contact</span>
                <span className="hidden lg:inline">Contact Us</span>
              </h2>
              <address className="flex flex-col gap-5 text-fg not-italic">
                <p className="text-xl font-medium">{address}</p>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="group relative inline-flex items-center self-start text-lg font-medium"
                >
                  <HoverLabel arrow>{contact.phone}</HoverLabel>
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="group relative inline-flex items-center self-start text-xl font-medium"
                >
                  <HoverLabel arrow>{contact.email}</HoverLabel>
                </a>
              </address>
            </div>
          </div>

          <div className="flex flex-col gap-3 text-sm font-regular text-fg lg:w-[43rem] lg:max-w-full">
            <p>2026-IDEO</p>
            <p>
              {legalLinks.map((link, index) => (
                <span key={link.href}>
                  {index > 0 && " . "}
                  <Link href={link.href} className="group">
                    <HoverLabel>{link.label}</HoverLabel>
                  </Link>
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="relative hidden aspect-[521/378] shrink-0 lg:block lg:w-[min(32.5625rem,36%)]">
          <DotBlob />
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-6 lg:gap-10", className)}>
      <h2 className="text-sm font-regular text-fg-muted lg:text-xs">{title}</h2>
      <ul className="flex flex-col gap-6 text-xl font-medium text-fg lg:gap-5">{children}</ul>
    </div>
  );
}

/*
 * Hover / keyboard focus matches the service rows: the label turns bold and,
 * on the larger links, an arrow fades in and turns to point right
 * (requested 2026-12-02, not in Figma). A hidden bold copy of the label
 * reserves the bold width so neighbouring text does not shift.
 */
function HoverLabel({ children, arrow = false }: { children: string; arrow?: boolean }) {
  return (
    <>
      <span
        data-label={children}
        className="inline-flex flex-col transition-colors duration-(--duration-slow) ease-standard group-hover:font-bold group-hover:text-pink-500 group-focus-visible:font-bold group-focus-visible:text-pink-500 after:invisible after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-label)]"
      >
        {children}
      </span>
      {arrow && (
        <ArrowUpRightIcon
          size={20}
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-full -mt-2.5 ml-2 -translate-x-1 opacity-0 transition-[opacity,translate,rotate] duration-(--duration-slow) ease-standard group-hover:translate-x-0 group-hover:rotate-45 group-hover:text-pink-500 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:rotate-45 group-focus-visible:text-pink-500 group-focus-visible:opacity-100"
        />
      )}
    </>
  );
}

import { DotRingField } from "@/components/ui";
import type { Metadata } from "next";
import Image from "next/image";

import { ArrowLink } from "@/components/contact/arrow-link";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { FaqList } from "@/components/contact/faq-list";
import { SiteShell } from "@/components/layout/site-shell";
import { CtaBanner, ServicesMarquee } from "@/components/sections";
import { Button } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { contactHero, enquiry, faq, sayHello, studio } from "@/content/contact";
import { ctaBanner, marqueeItems } from "@/content/services";

export const metadata: Metadata = {
  title: "Contact Us: Start a Project with Our Kochi Design Studio",
  description:
    "Tell IDEO Graphics about your website, app or brand project. Send an enquiry, email info@ideogfx.com or visit our studio in Kakkanad, Kochi. We reply within one working day.",
  alternates: { canonical: "/contact" },
};

const { contact } = siteConfig;
const mailto = `mailto:${contact.email}`;
const address = `${contact.address.street}, ${contact.address.locality}, ${contact.address.region} ${contact.address.postalCode}`;
const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&z=16&output=embed`;

/*
 * Contact us page, built from Figma frames 529:20475 (desktop 1920),
 * 529:20327 (tablet 768) and 529:20411 (mobile 375).
 * Deviations and open questions: docs/contact-page-audit.md.
 */
export default function ContactPage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section data-theme="light" className="bg-surface text-fg">
        <div className="container-content pt-30 pb-10 md:pt-35 lg:pt-50">
          <div className="flex flex-col gap-[4.375rem] lg:flex-row lg:items-stretch">
            <div className="flex min-w-0 flex-col justify-center gap-16 lg:flex-[0_1_46.875rem]">
              <div className="flex flex-col gap-10">
                <h1 className="text-display font-bold">
                  {contactHero.titleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h1>
                <p className="text-md">
                  {contactHero.introLines.map((line) => (
                    <span key={line} className="md:block">
                      {line}{" "}
                    </span>
                  ))}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-10 gap-y-4 lg:gap-x-6">
                <Button href={contactHero.action.href} size="lg">
                  {contactHero.action.label}
                </Button>
                <p className="hidden text-md font-medium text-fg-muted md:block">{contactHero.promise}</p>
              </div>
            </div>
            <div className="relative h-[23.5625rem] overflow-hidden rounded-lg md:h-[37.375rem] lg:h-auto lg:min-h-[25rem] lg:min-w-[20rem] lg:flex-1">
              <Image
                src={contactHero.image.src}
                alt={contactHero.image.alt}
                fill
                preload
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 01 / Say hello */}
      <section data-theme="light" aria-labelledby="say-hello-title" className="bg-surface text-fg">
        <div className="container-content max-md:px-10">
          <div className="flex flex-col gap-[4.375rem] py-10 lg:flex-row lg:justify-between lg:gap-10 lg:border-t lg:border-neutral-350 lg:pt-[4.25rem] lg:pb-[8.375rem]">
            <div className="flex flex-col gap-[3.125rem] lg:w-[45.625rem] lg:shrink">
              <div className="flex flex-col gap-[1.625rem]">
                <p className="text-xs text-fg-muted">{sayHello.eyebrow}</p>
                <h2 id="say-hello-title" className="text-3xl font-medium md:text-5xl">
                  {sayHello.titleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
              </div>
              <p className="text-xl text-fg-muted">
                <span className="md:hidden">{sayHello.description.mobile}</span>
                <span className="hidden md:inline">{sayHello.description.default}</span>
              </p>
            </div>

            <div className="flex w-full flex-col gap-[2.4375rem] md:max-w-[41.25rem] lg:shrink-0">
              <div className="flex flex-col gap-[1.6875rem]">
                <div className="flex flex-col gap-[1.3125rem]">
                  <p className="text-xs text-fg-muted">{sayHello.emailLabel}</p>
                  <ArrowLink
                    href={mailto}
                    className="text-[1.5rem] leading-[2.125rem] text-fg md:text-5xl md:[&_svg]:size-8"
                  >
                    {contact.email}
                  </ArrowLink>
                </div>
                <div className="h-px bg-neutral-350" />
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-xs text-fg-muted">{sayHello.socialLabel}</p>
                <ul className="grid w-fit grid-cols-2 gap-4 md:flex">
                  {sayHello.social.map((item) => (
                    <li key={item.label}>
                      <ArrowLink href={item.href} external className="text-xl text-fg">
                        {item.label}
                      </ArrowLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / Start a project */}
      <section
        id="start-a-project"
        data-theme="dark"
        aria-labelledby="start-a-project-title"
        className="relative isolate scroll-mt-6 overflow-clip bg-surface text-fg"
      >
        <DotRingField />
        <div className="container-content flex flex-col gap-5 py-10 lg:flex-row lg:gap-10 lg:py-[6.25rem]">
          <div className="flex flex-col gap-20 lg:w-[30rem] lg:shrink-0 lg:gap-[8.375rem]">
            <div className="flex flex-col gap-10">
              <p className="text-xs font-medium text-fg-muted md:font-regular">{enquiry.eyebrow}</p>
              <h2
                id="start-a-project-title"
                className="text-3xl font-bold md:text-5xl lg:max-w-[29.375rem] lg:text-6xl"
              >
                {enquiry.title}
              </h2>
              <p className="text-lg font-medium text-fg-muted md:text-xl md:font-regular lg:max-w-[27.5rem]">
                {enquiry.introLines.map((line) => (
                  <span key={line} className="lg:block">
                    {line}{" "}
                  </span>
                ))}
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <p className="text-xs font-medium text-fg-muted md:font-regular">{enquiry.emailLabel}</p>
              <ArrowLink href={mailto} className="text-xl font-bold text-fg md:font-medium">
                {contact.email}
              </ArrowLink>
            </div>
          </div>
          <div className="min-w-0 lg:flex-1">
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* 03 / Find the studio. Desktop sits on the page lavender; tablet and mobile on white. */}
      <section aria-labelledby="studio-title" data-theme="light" className="bg-white text-fg lg:bg-surface">
        <div className="container-content flex flex-col gap-5 py-10 max-md:px-10 lg:flex-row lg:justify-between lg:gap-10 lg:py-[6.25rem]">
          <div className="flex flex-col gap-7 lg:w-[42.625rem] lg:shrink lg:gap-[3.4375rem]">
            <p className="text-xs font-medium text-fg-muted">{studio.eyebrow}</p>
            <div className="flex flex-col gap-[4.75rem] lg:contents">
              <div className="flex flex-col gap-10 lg:gap-6">
                <h2 id="studio-title" className="text-3xl font-medium md:text-5xl lg:text-6xl lg:font-bold">
                  {studio.titleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
                <p className="text-md text-fg-muted md:text-[1.5rem] md:leading-[2.125rem]">
                  {studio.descriptionLines.map((line) => (
                    <span key={line} className="md:block">
                      {line}{" "}
                    </span>
                  ))}
                </p>
              </div>
              <div className="flex flex-col gap-[1.375rem] lg:contents">
                <div className="flex flex-col gap-[1.375rem] lg:gap-3">
                  <p className="text-xs font-medium text-fg-muted">{studio.addressLabel}</p>
                  <address className="text-xl font-medium text-fg not-italic">{address}</address>
                </div>
                <ArrowLink
                  href={`${mailto}?subject=${encodeURIComponent(studio.callback.subject)}`}
                  className="text-xl text-fg"
                >
                  {studio.callback.label}
                </ArrowLink>
              </div>
            </div>
          </div>
          <div className="relative h-[37.5rem] w-full shrink-0 overflow-hidden rounded-lg bg-neutral-200 lg:w-[45rem] lg:max-w-[50%]">
            {/* Live Google map (keyless embed), replacing the Figma screenshot (requested 2026-12-03). */}
            <iframe
              src={mapEmbedUrl}
              title={studio.map.title}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </section>

      {/* 04 / A few answers */}
      <section
        data-theme="dark"
        aria-labelledby="faq-title"
        className="relative isolate overflow-clip bg-surface text-fg"
      >
        <DotRingField />
        <div className="container-content flex flex-col gap-[4.375rem] py-10 max-md:px-10 lg:flex-row lg:items-start lg:py-[6.25rem]">
          <div className="flex flex-col gap-[3.0625rem] lg:w-[33.125rem] lg:shrink-0">
            <p className="text-xs text-fg-muted">{faq.eyebrow}</p>
            <h2 id="faq-title" className="text-3xl font-medium md:text-5xl lg:text-6xl">
              {faq.titleLines.map((line) => (
                <span key={line} className="lg:block">
                  {line}{" "}
                </span>
              ))}
            </h2>
            <p className="text-md text-fg-muted md:text-xl">
              {faq.descriptionLines.map((line) => (
                <span key={line} className="lg:block">
                  {line}{" "}
                </span>
              ))}
            </p>
            <ArrowLink href={mailto} className="text-xl text-fg">
              {contact.email}
            </ArrowLink>
          </div>
          <div className="min-w-0 lg:max-w-[52.5rem] lg:flex-1">
            <FaqList items={faq.items} />
          </div>
        </div>
      </section>

      {/* Mobile frame shows the services marquee above "Have an Idea in Mind?" */}
      <div className="md:hidden">
        <ServicesMarquee items={marqueeItems} />
      </div>

      <CtaBanner
        {...ctaBanner}
        primaryAction={{ ...ctaBanner.primaryAction, href: "#start-a-project" }}
        secondaryAction={{ ...ctaBanner.secondaryAction, href: mailto }}
      />
    </SiteShell>
  );
}

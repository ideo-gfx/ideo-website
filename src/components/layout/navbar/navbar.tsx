"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState, type MouseEvent } from "react";

import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/icons";
import { Button, Logo } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import type { Link as NavLink, NavItem } from "@/types/content";

/*
 * Navbar from Figma 852:58353. Seven states are drawn:
 *   md+   Navbar (1440) / Navbar-medium (688), and their "expanded" mega menus
 *   < md  Navbar small, small-expanded (menu) and small-services open (sub-panel)
 * It is fixed 40px from the top of the viewport, inside the content container,
 * and stays in place while the page scrolls.
 */

// Figma: rgba(0,0,0,.3) with a background blur of 20 (CSS blur is half of Figma's radius).
const glass = "liquid-glass rounded-md text-on-nav";

// Not in Figma (user asked 2026-12-09): soft light fill on hover/focus, readable on light and dark pages.
const navHover =
  "transition-colors duration-(--duration-base) ease-standard hover:bg-on-nav/15 focus-visible:bg-on-nav/15";

/** Close a menu when any link inside it is clicked, even one to the current page. */
const closeOnLinkClick = (close: () => void) => (event: MouseEvent) => {
  if ((event.target as Element).closest("a")) close();
};

type NavbarProps = {
  items: NavItem[];
  mobileItems: NavItem[];
  contact: NavLink;
};

export function Navbar({ items, mobileItems, contact }: NavbarProps) {
  // Lighter glass while the page rests at the very top.
  const [atTop, setAtTop] = useState(true);
  // An open dropdown or menu switches to the same glass as the scrolled state.
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  // The work pages open on a dark canvas, so they keep the dark glass.
  const lightTop = !pathname.startsWith("/work");
  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-nav z-40"
      data-top={atTop && lightTop && !desktopOpen && !mobileOpen}
      data-menu={desktopOpen || mobileOpen}
    >
      <svg aria-hidden className="pointer-events-none absolute size-0">
        <filter id="liquid-glass-refract" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.014" numOctaves="2" seed="7" result="n" />
          <feGaussianBlur in="n" stdDeviation="3" result="nb" />
          <feDisplacementMap in="SourceGraphic" in2="nb" scale="70" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="container-content">
        <DesktopNav items={items} contact={contact} onOpenChange={setDesktopOpen} />
        <MobileNav items={mobileItems} contact={contact} onOpenChange={setMobileOpen} />
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------------ */
/* Tablet and desktop (768px and up)                                          */
/* ------------------------------------------------------------------------ */

function DesktopNav({
  items,
  contact,
  onOpenChange,
}: {
  items: NavItem[];
  contact: NavLink;
  onOpenChange: (open: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => onOpenChange(open), [open, onOpenChange]);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const megaItem = items.find((item) => item.groups?.length);

  useCloseOnRouteChange(pathname, () => setOpen(false));

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="hidden flex-col gap-2 md:flex" onClick={closeOnLinkClick(() => setOpen(false))}>
      <nav aria-label="Main" className={cn(glass, "flex items-center justify-between p-3")}>
        <div className="flex items-center gap-6">
          <Logo imageClassName="h-13 lg:h-14" preload />
          <ul className="flex items-center gap-4">
            {items.map((item) => (
              <li key={item.label}>
                {item.groups?.length ? (
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpen((value) => !value)}
                    className={cn(
                      "flex items-center gap-1 rounded-sm py-1.5 pr-1.5 pl-3 text-md font-regular",
                      navHover,
                      open && "bg-on-nav/15",
                    )}
                  >
                    {item.label}
                    {/* Chevron is drawn on the desktop states only */}
                    <ChevronDownIcon
                      size={14}
                      className={cn(
                        "hidden transition-transform duration-(--duration-base) ease-standard lg:block",
                        open && "rotate-180",
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={cn("flex items-center rounded-sm py-1.5 pr-1.5 pl-3 text-md font-regular", navHover)}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
        <Button href={contact.href}>{contact.label}</Button>
      </nav>

      {megaItem?.groups && (
        <div id={panelId} hidden={!open} className={cn(glass, "p-5")}>
          <div className="flex items-start py-2.5">
            {megaItem.groups.map((group, index) => (
              <div key={`${group.title}-${index}`} className="contents">
                {index > 0 && (
                  <div
                    aria-hidden
                    className="mx-4 flex h-[12.03125rem] w-px shrink-0 justify-center lg:mx-0 lg:w-auto lg:min-w-px lg:flex-1"
                  >
                    <span className="w-px bg-neutral-350" />
                  </div>
                )}
                <div className="flex min-w-px flex-1 flex-col gap-[0.9375rem]">
                  <p className="text-2xs font-regular">{group.title}</p>
                  <ul className="flex flex-col gap-1.5 text-xs font-medium lg:text-md lg:font-regular">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="underline decoration-transparent underline-offset-4 transition-colors duration-(--duration-base) ease-standard hover:decoration-current focus-visible:decoration-current lg:whitespace-nowrap"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          {/* Not in Figma: a way to reach the Services page itself (user's choice, 2026-12-02). */}
          <Link
            href={megaItem.href}
            className="group mt-2.5 flex items-center justify-between gap-4 border-t border-neutral-350 pt-4 text-xs font-medium lg:text-md"
          >
            <span className="group-hover:font-bold group-focus-visible:font-bold">All services</span>
            <ArrowUpRightIcon
              size={20}
              className="shrink-0 transition-transform duration-(--duration-slow) ease-standard group-hover:rotate-45 group-focus-visible:rotate-45"
            />
          </Link>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Mobile (below 768px)                                                       */
/* ------------------------------------------------------------------------ */

function MobileNav({
  items,
  contact,
  onOpenChange,
}: {
  items: NavItem[];
  contact: NavLink;
  onOpenChange: (open: boolean) => void;
}) {
  const [view, setView] = useState<"closed" | "menu" | string>("closed");
  useLayoutEffect(() => onOpenChange(view !== "closed"), [view, onOpenChange]);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const open = view !== "closed";
  const subItem = items.find((item) => item.label === view);

  useCloseOnRouteChange(pathname, () => setView("closed"));

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setView("closed");
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, view]);

  const close = () => setView("closed");

  return (
    <nav aria-label="Main" className="flex flex-col gap-2 md:hidden" onClick={closeOnLinkClick(close)}>
      {/* Bar: Navbar small (closed) / Navbar small-expanded (open) */}
      <div className={cn(glass, "flex items-center justify-between", open ? "h-14 px-3" : "p-3")}>
        {subItem ? (
          <button
            type="button"
            onClick={() => setView("menu")}
            className="flex items-center gap-1.5 text-xs leading-[1.375rem] text-on-nav"
          >
            <ChevronLeftIcon size={20} />
            Back
          </button>
        ) : (
          <Logo imageClassName="h-10" preload />
        )}
        <div className="flex items-center gap-3">
          {!open && (
            <Button href={contact.href} size="sm">
              {contact.label}
            </Button>
          )}
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => (open ? close() : setView("menu"))}
            className={cn("flex items-center", !open && "rounded-[0.25rem] bg-fade-neutral p-1")}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        className={cn(
          glass,
          "max-h-[calc(100dvh-8.5rem)] min-h-[min(35.6875rem,calc(100dvh-8.5rem))] flex-col overflow-y-auto px-5 pt-3 pb-4.5",
          open && "flex",
        )}
      >
        {subItem?.groups ? (
          <div className="flex flex-col gap-5">
            {subItem.groups.map((group, index, all) => (
              <div
                key={group.title}
                className={cn("flex flex-col gap-2", index < all.length - 1 && "border-b border-neutral-350 pb-4")}
              >
                <p className="text-2xs font-regular text-on-nav">{group.title}</p>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="flex h-8 items-center text-xs font-medium text-on-nav">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {/* Not in Figma: link to the Services page itself (user's choice, 2026-12-02). */}
            <Link
              href={subItem.href}
              className="box-content flex h-8 items-center justify-between border-t border-neutral-350 pt-4 text-xs font-medium text-on-nav"
            >
              All services
              <ArrowUpRightIcon size={16} className="shrink-0" />
            </Link>
          </div>
        ) : (
          <>
            <ul>
              {items.map((item) => (
                <li key={item.label} className="border-b border-neutral-350">
                  {item.groups?.length ? (
                    <button
                      type="button"
                      onClick={() => setView(item.label)}
                      className="flex h-12.5 w-full items-center justify-between text-sm font-medium text-on-nav"
                    >
                      {item.label}
                      <ChevronRightIcon size={16} />
                    </button>
                  ) : (
                    <Link href={item.href} className="flex h-12.5 items-center text-sm font-medium text-on-nav">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-auto grid grid-cols-2 gap-4">
              <Button href={`mailto:${siteConfig.contact.email}`} variant="outline">
                Email Us
              </Button>
              <Button href={contact.href}>Book a call</Button>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}

/** Closes a menu after client-side navigation. */
function useCloseOnRouteChange(pathname: string, close: () => void) {
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current !== pathname) {
      previous.current = pathname;
      close();
    }
  });
}

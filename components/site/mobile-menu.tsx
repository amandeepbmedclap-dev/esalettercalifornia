"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronRight, ShieldCheck } from "lucide-react";
import { business } from "@/lib/site";
import { MENU, type MenuLink } from "./nav-menu";
import { PawMark } from "./logo";
import { RollingLabel } from "./ui";

type Item = { href: string; label: string };

/** Quick-start cards at the top of the sheet: the two letters and their price. */
const QUICK_START = [
  { href: "/esa-letter/", label: "ESA Letter", note: "Housing", price: business.prices["ESA evaluation"] },
  {
    href: "/psychiatric-service-dog/",
    label: "PSD Letter",
    note: "Service dogs",
    price: business.prices["Psychiatric service dog evaluation"],
  },
];

const ORDER = ["Letters", "Your Rights", "Get started", "Resources"];

/** The desktop dropdown groups, plus the two top-level links gathered under "Get started". */
const SECTIONS: { label: string; links: MenuLink[] }[] = [
  ...MENU.flatMap((e) => (e.kind === "group" ? [{ label: e.label, links: e.links }] : [])),
  {
    label: "Get started",
    links: [
      { href: "/how-it-works/", label: "How It Works", description: "Intake, telehealth visit and your letter" },
      { href: "/pricing/", label: "Pricing", description: "Letters from $99, renewals $79" },
    ],
  },
].sort((a, b) => ORDER.indexOf(a.label) - ORDER.indexOf(b.label));

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

/** Staggered entrance: each block fades up a little after the one above it. */
const stagger = (i: number): CSSProperties => ({ animationDelay: `${60 + i * 35}ms` });

/**
 * Mobile/tablet menu: a full-height navy sheet under the header with
 * quick-start letter cards, grouped links with one-line descriptions, and a
 * pinned Apply CTA. Opens from the round toggle in the header.
 */
export function MobileMenu({ apply }: { apply: Item | null }) {
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [top, setTop] = useState(64);

  // The sheet starts at the bottom edge of the header bar.
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const header = buttonRef.current?.closest("header");
      if (header) setTop(Math.round(header.getBoundingClientRect().bottom));
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const closeMenu = () => setOpenPath(null);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpenPath((curr) => (curr === pathname ? null : pathname))}
        className={`relative z-50 flex size-10 cursor-pointer items-center justify-center rounded-full shadow-sm transition-colors duration-200 active:scale-95 ${
          open ? "bg-[#F9B649]" : "bg-white"
        }`}
      >
        <span className="relative h-2.5 w-4" aria-hidden>
          <span
            className={`absolute left-0 h-[1.75px] w-full rounded-full bg-[#0A0A0A] transition-all duration-300 ${
              open ? "top-[4px] rotate-45" : "top-[1px]"
            }`}
          />
          <span
            className={`absolute left-0 h-[1.75px] w-full rounded-full bg-[#0A0A0A] transition-all duration-300 ${
              open ? "top-[4px] -rotate-45" : "top-[7.5px]"
            }`}
          />
        </span>
      </button>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="menu-fade-in fixed inset-x-0 bottom-0 z-40 flex flex-col bg-[#212733] text-white"
          style={{ top }}
        >
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-5 [scrollbar-width:thin] sm:px-8">
            {/* Quick start: the two letters with their price */}
            <div className="menu-pop-in grid grid-cols-2 gap-3" style={stagger(0)}>
              {QUICK_START.map((q) => {
                const active = isActive(pathname, q.href);
                return (
                  <Link
                    key={q.href}
                    href={q.href}
                    onClick={closeMenu}
                    className={`group flex flex-col justify-between rounded-2xl p-4 transition-colors ${
                      active ? "bg-[#F9B649] text-[#0A0A0A]" : "bg-white/[0.07] hover:bg-white/[0.11]"
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      <PawMark className="size-6" color={active ? "#0A0A0A" : "#F9B649"} />
                      <ArrowUpRight
                        className={`size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                          active ? "text-[#0A0A0A]" : "text-white/70"
                        }`}
                        aria-hidden
                      />
                    </span>
                    <span className="mt-5 block">
                      <span className="block text-[17px] font-medium tracking-[-0.02em]">{q.label}</span>
                      <span className={`mt-0.5 block text-xs ${active ? "text-[#0A0A0A]/80" : "text-white/75"}`}>
                        {q.note}
                        {q.price && <> · ${q.price}</>}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Grouped links, same groups as the desktop dropdowns */}
            {SECTIONS.map((section, i) => (
              <section key={section.label} className="menu-pop-in mt-7" style={stagger(i + 1)}>
                <h2 className="font-mono-label px-1 text-[11px] uppercase tracking-[0.14em] text-[#F9B649]">
                  {section.label}
                </h2>
                <ul className="mt-2 divide-y divide-white/[0.07] overflow-hidden rounded-2xl bg-white/[0.04]">
                  {section.links.map((link) => {
                    const active = isActive(pathname, link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={closeMenu}
                          aria-current={active ? "page" : undefined}
                          className="group flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-white/[0.06]"
                        >
                          <span
                            className={`size-1.5 shrink-0 rounded-full ${active ? "bg-[#F9B649]" : "bg-white/30"}`}
                            aria-hidden
                          />
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block text-[15px] font-medium tracking-[-0.01em] ${
                                active ? "text-[#F9B649]" : "text-white"
                              }`}
                            >
                              {link.label}
                            </span>
                            <span className="mt-0.5 block truncate text-xs text-white/70">{link.description}</span>
                          </span>
                          <ChevronRight
                            className="size-4 shrink-0 text-white/50 transition-transform group-hover:translate-x-0.5"
                            aria-hidden
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}

            <Link
              href="/"
              onClick={closeMenu}
              className="menu-pop-in mt-6 inline-flex min-h-6 items-center gap-2 px-1 text-sm text-white/80 hover:text-white"
              style={stagger(SECTIONS.length + 1)}
            >
              <span
                className={`size-1.5 rounded-full ${pathname === "/" ? "bg-[#F9B649]" : "bg-white/30"}`}
                aria-hidden
              />
              Back to home
            </Link>
          </div>

          {/* Pinned call to action */}
          {apply && (
            <div className="shrink-0 border-t border-white/10 bg-[#1b2029] px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-8">
              <Link href={apply.href} className="medora-pill-btn flex w-full py-1.5 pl-6 pr-1.5 text-[15px] [--medora-dot:36px]">
                <RollingLabel>{apply.label}</RollingLabel>
                <span className="medora-arrow-circle size-9 shrink-0" aria-hidden>
                  <ArrowUpRight className="medora-arrow-primary size-4" strokeWidth={2} />
                  <ArrowUpRight className="medora-arrow-secondary size-4" strokeWidth={2} />
                </span>
              </Link>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-white/75">
                <ShieldCheck className="size-3.5 text-[#F9B649]" aria-hidden />
                California-licensed physician · Private telehealth
              </p>
            </div>
          )}
        </nav>
      )}
    </div>
  );
}

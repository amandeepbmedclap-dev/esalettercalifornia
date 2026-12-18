"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { MEDORA_EASE } from "./medora-motion";
import { MobileMenu } from "./mobile-menu";
import { Logo } from "./logo";
import { RollingLabel } from "./ui";

type NavItem = { label: string; href: string };
type MenuLink = { href: string; label: string; description: string };
type MenuEntry =
  | { kind: "link"; href: string; label: string }
  | { kind: "group"; key: string; label: string; links: MenuLink[] };

/** Links not flagged for the header in the content sheet, kept reachable. */
const EXTRA_GUIDES: NavItem[] = [
  { label: "ESA vs. Service Dog", href: "/esa-vs-psd/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Articles & Insights", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];

/**
 * Compact desktop menu: related pages grouped into dropdowns so the bar
 * shows five entries instead of ten. Labels for sheet-driven pages come
 * from the sheet (`items`); the description lines are fixed here.
 */
const MENU: MenuEntry[] = [
  {
    kind: "group",
    key: "letters",
    label: "Letters",
    links: [
      { href: "/esa-letter/", label: "ESA Letter", description: "Housing protection for your emotional support animal" },
      { href: "/psychiatric-service-dog/", label: "Service Dog Letter", description: "Documentation for task-trained psychiatric service dogs" },
      { href: "/qualifying-conditions/", label: "Qualifying Conditions", description: "Conditions that may support an ESA or PSD letter" },
      { href: "/esa-vs-psd/", label: "ESA vs. Service Dog", description: "Compare rights, training and documentation" },
    ],
  },
  {
    kind: "group",
    key: "rights",
    label: "Your Rights",
    links: [
      { href: "/housing/", label: "Housing Rights", description: "No-pet leases, pet fees, HOAs and campus housing" },
      { href: "/travel/", label: "Travel", description: "Airlines, public transit and travelling with your animal" },
      { href: "/locations/", label: "Locations", description: "Telehealth care in cities across California" },
    ],
  },
  { kind: "link", href: "/how-it-works/", label: "How It Works" },
  { kind: "link", href: "/pricing/", label: "Pricing" },
  {
    kind: "group",
    key: "resources",
    label: "Resources",
    links: [
      { href: "/faq/", label: "FAQ", description: "Answers to common California ESA questions" },
      { href: "/blog/", label: "Articles & Insights", description: "Guides on ESA law, housing and service dogs" },
      { href: "/about/", label: "About Us", description: "Our physician, standards and license details" },
      { href: "/contact/", label: "Contact", description: "Get in touch with our care team" },
    ],
  },
];

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

/**
 * Medora-style clean top navigation:
 * - Left wordmark
 * - Centered compact menu with grouped dropdowns
 * - Right CTA pill with circular ↗ arrow badge
 */
export function BrandNav({
  items,
  apply,
  scrolled,
  lightHero,
}: {
  items: NavItem[];
  apply: NavItem | null;
  scrolled: boolean;
  lightHero: boolean;
}) {
  const path = usePathname();
  // Remember which path a menu was opened on so navigating closes it.
  const [open, setOpen] = useState<{ key: string; path: string } | null>(null);
  const openKey = open && open.path === path ? open.key : null;
  const navRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const light = scrolled || lightHero;

  const sheetLabel = new Map(items.map((i) => [i.href, i.label]));

  useEffect(() => {
    if (!openKey) return;
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openKey]);

  return (
    <div className="flex min-w-0 flex-1 items-center gap-4">
      <Link
        href="/"
        aria-label="ESA Letter California home"
        className={`shrink-0 rounded-xl transition-colors duration-300 ${
          light
            ? "bg-white/95 px-2.5 py-1 shadow-sm lg:bg-transparent lg:p-0 lg:shadow-none"
            : "bg-white/95 px-2.5 py-1 shadow-sm"
        }`}
      >
        <Logo className="h-8 w-auto sm:h-9 md:h-10" priority />
      </Link>

      <nav ref={navRef} aria-label="Main" className="hidden min-w-0 flex-1 justify-center lg:flex">
        <ul className="flex items-center gap-7 text-[15px] font-medium tracking-[-0.01em]">
          {MENU.map((entry) => {
            if (entry.kind === "link") {
              const active = isActive(path, entry.href);
              return (
                <li key={entry.href}>
                  <Link
                    href={entry.href}
                    aria-current={active ? "page" : undefined}
                    className={`medora-underline-link relative whitespace-nowrap py-1 transition-opacity duration-200 ${
                      active ? "opacity-100" : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    {entry.label}
                  </Link>
                </li>
              );
            }

            const isOpen = openKey === entry.key;
            const groupActive = entry.links.some((l) => isActive(path, l.href));
            const panelId = `nav-${entry.key}`;
            return (
              <li
                key={entry.key}
                className="relative"
                onMouseEnter={() => setOpen({ key: entry.key, path })}
                onMouseLeave={() => setOpen(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={(e) => {
                    // A mouse already opened the menu on hover, so a click keeps it open;
                    // keyboard (detail 0) and touch toggle it.
                    const hoverMouse = e.detail > 0 && window.matchMedia("(hover: hover)").matches;
                    setOpen((curr) =>
                      !hoverMouse && curr?.key === entry.key && curr.path === path
                        ? null
                        : { key: entry.key, path },
                    );
                  }}
                  className={`medora-underline-link relative inline-flex cursor-pointer items-center gap-1 whitespace-nowrap py-1 transition-opacity duration-200 ${
                    isOpen || groupActive ? "opacity-100" : "opacity-85 hover:opacity-100"
                  }`}
                  {...(groupActive ? { "aria-current": "page" as const } : {})}
                >
                  <span>{entry.label}</span>
                  <ChevronDown
                    aria-hidden
                    className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    // pt-3 bridges the gap so the pointer can travel into the panel.
                    <div id={panelId} className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3">
                      <m.div
                        initial={reduce ? false : { opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduce ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: MEDORA_EASE }}
                        className={`w-80 rounded-2xl border p-2 shadow-2xl ${
                          light ? "border-black/10 bg-white text-[#0A0A0A]" : "border-white/15 bg-[#212733] text-white"
                        }`}
                      >
                        <ul className="space-y-0.5">
                          {entry.links.map((l) => {
                            const active = isActive(path, l.href);
                            return (
                              <li key={l.href}>
                                <Link
                                  href={l.href}
                                  aria-current={active ? "page" : undefined}
                                  onClick={() => setOpen(null)}
                                  className={`group/item flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors ${
                                    light
                                      ? active
                                        ? "bg-[#F3F1EB]"
                                        : "hover:bg-[#F3F1EB]"
                                      : active
                                        ? "bg-white/15"
                                        : "hover:bg-white/10"
                                  }`}
                                >
                                  <span>
                                    <span className="block text-[14px] font-medium">
                                      {sheetLabel.get(l.href) ?? l.label}
                                    </span>
                                    <span
                                      className={`mt-0.5 block text-[12.5px] font-normal leading-snug ${
                                        light ? "text-[#4D4D4D]" : "text-white/65"
                                      }`}
                                    >
                                      {l.description}
                                    </span>
                                  </span>
                                  <ArrowUpRight
                                    className="mt-0.5 size-3.5 shrink-0 opacity-50 transition-opacity group-hover/item:opacity-100"
                                    aria-hidden
                                  />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </m.div>
                    </div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="ml-auto flex items-center gap-2.5">
        {apply?.href && (
          <Link
            href={apply.href}
            className="medora-pill-btn hidden py-1 pl-4 pr-1 text-[15px] tracking-[-0.02em] [--medora-dot:34px] sm:inline-flex"
          >
            <RollingLabel>{apply.label}</RollingLabel>
            <span className="medora-arrow-circle size-[34px] shrink-0" aria-hidden>
              <ArrowUpRight className="medora-arrow-primary size-4" strokeWidth={2} />
              <ArrowUpRight className="medora-arrow-secondary size-4" strokeWidth={2} />
            </span>
          </Link>
        )}
        <MobileMenu links={[...items, ...EXTRA_GUIDES]} apply={apply} />
      </div>
    </div>
  );
}

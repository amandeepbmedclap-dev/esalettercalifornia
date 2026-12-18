"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { RollingLabel } from "./ui";

type Item = { href: string; label: string };

/**
 * Medora-style mobile/tablet menu:
 * - Circular white '=' / '×' toggle button on the top bar
 * - Floating deep-navy (#212733) rounded drawer with thin crisp border
 * - Dimmed backdrop & pinned neon-lime primary CTA
 */
export function MobileMenu({ links, apply }: { links: Item[]; apply: Item | null }) {
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [pos, setPos] = useState<{ top: number; right: number }>({ top: 72, right: 16 });

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const button = buttonRef.current;
      if (!button) return;
      const rect = button.getBoundingClientRect();
      setPos({
        top: rect.bottom + 12,
        right: Math.max(16, window.innerWidth - rect.right),
      });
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

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpenPath((curr) => (curr === pathname ? null : pathname))}
        className="relative z-50 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#0A0A0A] shadow-sm transition-transform duration-200 active:scale-95"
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
          <>
            <button
              type="button"
              aria-label="Close menu"
              className="menu-fade-in fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px]"
              onClick={() => {
                setOpenPath(null);
                buttonRef.current?.focus();
              }}
            />

            <nav
              id="mobile-nav"
              aria-label="Mobile"
              className="menu-drop-in fixed z-50 flex w-[min(21rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#212733] p-3 text-white shadow-2xl"
              style={{
                top: pos.top,
                right: pos.right,
                maxHeight: `calc(100dvh - ${pos.top}px - 16px)`,
              }}
            >
              <ul className="flex flex-col divide-y divide-white/8 overflow-y-auto overscroll-contain text-[15px] font-medium [scrollbar-width:thin]">
                <li>
                  <Link
                    href="/"
                    className={`block rounded-xl px-4 py-3 transition-colors ${
                      pathname === "/" ? "text-[#F9B649]" : "text-white hover:bg-white/8"
                    }`}
                  >
                    Home
                  </Link>
                </li>
                {links.map((item) => {
                  const active = pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`block rounded-xl px-4 py-3 transition-colors ${
                          active ? "text-[#F9B649]" : "text-white/90 hover:bg-white/8 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {apply && (
                <Link
                  href={apply.href}
                  className="medora-pill-btn mt-3 flex w-full shrink-0 justify-between py-1.5 pl-6 pr-1.5 text-sm"
                >
                  <RollingLabel>{apply.label}</RollingLabel>
                  <span className="medora-arrow-circle size-8 shrink-0" aria-hidden>
                    <ArrowUpRight className="medora-arrow-primary size-4" strokeWidth={2} />
                    <ArrowUpRight className="medora-arrow-secondary size-4" strokeWidth={2} />
                  </span>
                </Link>
              )}
            </nav>
          </>
        )}
    </div>
  );
}

"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

type Item = { href: string; label: string };

/**
 * Phone and tablet menu. The header CTA is pinned to the bottom of the panel
 * so it never splits the link list, and the links scroll if the screen is short.
 */
export function MobileMenu({ links, apply }: { links: Item[]; apply: Item | null }) {
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; right: number } | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
        setOpen(false);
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
    <div className="min-[1360px]:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="relative z-50 flex cursor-pointer items-center rounded-full bg-white/60 p-2.5 hover:bg-white"
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>

      {open && pos && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-x-0 bottom-0 z-40 bg-[#2B1B3D]/25"
            style={{ top: pos.top - 12 }}
            onClick={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
          />
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="fixed z-50 flex w-[min(18rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[#2B1B3D]/10 bg-white p-3 shadow-2xl"
            style={{ top: pos.top, right: pos.right, maxHeight: `calc(100dvh - ${pos.top}px - 16px)` }}
          >
            <ul className="flex flex-col overflow-y-auto overscroll-contain text-[15px] font-bold [scrollbar-width:thin]">
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-2xl px-4 py-2.5 hover:bg-[#F3E8FF] hover:text-[#595AE4]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            {apply && (
              <Link
                href={apply.href}
                className="btn-stitched mt-2 flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#595AE4] px-4 py-3 text-sm font-bold text-white hover:bg-[#4b4cd8]"
              >
                {apply.label} <ArrowRight aria-hidden className="size-4" />
              </Link>
            )}
          </nav>
        </>
      )}
    </div>
  );
}

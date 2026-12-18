"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BrandNav } from "./brand-nav";

type NavLink = { label: string; href: string };

/**
 * Medora-calibrated site header:
 * - Transparent over dark full-bleed heroes on desktop, dark ink over light split heroes
 * - Smooth frosted glass transition on scroll
 * - Solid crisp dark bar on mobile viewports (< lg) matching Medora's mobile header
 */
export function HeaderBar({ items, apply }: { items: NavLink[]; apply: NavLink | null }) {
  const path = usePathname();
  const [heroMode, setHeroMode] = useState<"photo" | "light">("photo");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sync = () => {
      const hasLightHero = !!document.querySelector("[data-hero='light']");
      const hasPhotoHero = !!document.querySelector("[data-hero='photo']");
      setHeroMode(hasLightHero || !hasPhotoHero ? "light" : "photo");
      setScrolled(window.scrollY > 36);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [path]);

  const desktopHeaderTone = scrolled
    ? "lg:bg-white/92 lg:text-[#0A0A0A] lg:border-b lg:border-black/[0.08] lg:backdrop-blur-md"
    : heroMode === "photo"
      ? "lg:border-0 lg:bg-transparent lg:text-white"
      : "lg:border-0 lg:bg-transparent lg:text-[#0A0A0A]";

  const mobileHeaderTone =
    heroMode === "light" && !scrolled
      ? "bg-white/95 text-[#0A0A0A] border-b border-black/[0.06] backdrop-blur-md"
      : "bg-[#0A0A0A] text-white";

  return (
    <>
      <div
        aria-hidden
        className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-50"
      />
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${mobileHeaderTone} ${desktopHeaderTone}`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center px-5 py-2.5 sm:px-8 lg:py-3">
          <BrandNav
            items={items}
            apply={apply}
            scrolled={scrolled}
            lightHero={heroMode === "light"}
          />
        </div>
      </header>
    </>
  );
}

import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import { getHeaderNav } from "@/lib/data";
import { Logo } from "./logo";

/** Sitewide header. Items come from the sheet's "In header nav" column. */
export function SiteHeader() {
  const nav = getHeaderNav();
  const links = nav.filter((p) => p.path !== "/apply/");
  const apply = nav.find((p) => p.path === "/apply/");

  return (
    <header className="relative z-40 w-full bg-[#E5C6FF] text-[#2B1B3D]">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link href="/" aria-label="ESA Letter California home" className="shrink-0 rounded-xl">
          <Logo priority className="h-14 w-auto md:h-16" />
        </Link>

        <nav aria-label="Main" className="hidden min-[1360px]:block">
          <ul className="flex items-center gap-0.5 whitespace-nowrap text-[13.5px] font-bold">
            {links.map((p) => (
              <li key={p.path}>
                <Link
                  href={p.path}
                  className="rounded-full px-2 py-2 transition-colors hover:bg-white/50 hover:text-[#595AE4]"
                >
                  {p.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {apply && (
            <Link
              href={apply.path}
              className="btn-stitched hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#595AE4] px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-[1.03] hover:bg-[#4b4cd8] sm:inline-flex"
            >
              {apply.navLabel} <ArrowRight aria-hidden className="size-4" />
            </Link>
          )}

          {/* No-JS mobile menu */}
          <details className="relative min-[1360px]:hidden">
            <summary
              aria-label="Open menu"
              className="flex cursor-pointer list-none items-center rounded-full bg-white/60 p-2.5 hover:bg-white [&::-webkit-details-marker]:hidden"
            >
              <Menu className="size-5" aria-hidden />
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute right-0 z-50 mt-3 w-[min(18rem,calc(100vw-2.5rem))] rounded-3xl border border-[#2B1B3D]/10 bg-white p-3 shadow-2xl"
            >
              <ul className="flex flex-col text-[15px] font-bold">
                {nav.map((p) => (
                  <li key={p.path}>
                    <Link
                      href={p.path}
                      className={
                        p.path === "/apply/"
                          ? "mt-2 block rounded-full bg-[#595AE4] px-4 py-3 text-center text-white"
                          : "block rounded-2xl px-4 py-2.5 hover:bg-[#F3E8FF] hover:text-[#595AE4]"
                      }
                    >
                      {p.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

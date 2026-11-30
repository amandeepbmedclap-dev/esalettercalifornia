import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { FooterPetWalkers } from "@/components/footer-pet-walkers";
import { ScallopDivider } from "@/components/scallop-divider";
import { getFooterGroups } from "@/lib/data";
import { business, SITE_NAME } from "@/lib/site";
import { Logo } from "./logo";
import { ButtonLink } from "./ui";

/** Sitewide footer. Links come from the sheet's "In footer" column, grouped by silo. */
export function SiteFooter() {
  const groups = getFooterGroups();
  const { address } = business;

  return (
    <footer className="relative w-full overflow-hidden bg-[#A7EFFD] text-[#19525D]">
      <ScallopDivider color="#F9F8F4" bgColor="#A7EFFD" height={32} />
      <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 md:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${SITE_NAME} home`} className="inline-block rounded-xl">
              <Logo className="h-16 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-sm font-medium leading-relaxed text-[#19525D]/85">
              Telehealth evaluations for emotional support animal and psychiatric service dog
              letters with a California-licensed physician, following AB 468.
            </p>
            <ul className="mt-5 space-y-2 text-sm font-semibold">
              <li className="flex gap-2">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" />
                {address.streetAddress}, {address.addressLocality}, {address.addressRegion}{" "}
                {address.postalCode}
              </li>
              <li className="flex gap-2">
                <Clock aria-hidden className="mt-0.5 size-4 shrink-0" />
                {business.hours}
              </li>
            </ul>
            <ButtonLink href="/apply/" className="mt-6">
              Start evaluation
            </ButtonLink>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {groups.map((g) => (
              <div key={g.label}>
                <h2 className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-[#19525D]">
                  {g.label}
                </h2>
                <ul className="space-y-2.5 text-[15px] font-semibold text-[#19525D]/80">
                  {g.items.map((p) => (
                    <li key={p.path}>
                      <Link href={p.path} className="rounded transition-colors hover:text-[#595AE4]">
                        {p.navLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="relative mt-10 select-none">
          <div className="relative z-10 -mb-8 w-full sm:-mb-12">
            <FooterPetWalkers />
          </div>
          <p
            aria-hidden
            className="pointer-events-none text-center text-[7vw] font-black leading-none tracking-tighter text-[#19525D] xl:text-[92px]"
          >
            {SITE_NAME}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-[#19525D]/20 py-7 text-xs font-medium text-[#19525D]/80 md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl leading-relaxed">
            Information on this site is general and is not legal advice or a substitute for
            professional medical care. If you are in crisis, call or text 988 (Suicide &amp; Crisis
            Lifeline) or call 911.
          </p>
          <p className="whitespace-nowrap">
            &copy; 2026 {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

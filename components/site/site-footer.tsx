import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFooterGroups } from "@/lib/data";
import { business, SITE_NAME, APPLY_HREF } from "@/lib/site";
import {
  DirectionalReveal,
} from "./reveal";
import { ButtonLink, Container } from "./ui";

const TRUST_BAR_LINKS = [
  { label: "Verify CA License", href: "/about/verify-our-license/" },
  { label: "ESA Letter Guide", href: "/esa-letter/" },
  { label: "HIPAA Notice", href: "/hipaa-notice-of-privacy-practices/" },
  { label: "Contact Care", href: "/contact/" },
];

/**
 * Medora architectural white footer:
 * - Left statement + lime CTA, right blueprint link columns
 * - Full-width #F3F1EB cream quick-trust strip with ↗ links
 * - Practice metadata & crisis helpline legal row
 */
export function SiteFooter() {
  const groups = getFooterGroups();
  const { address } = business;

  return (
    <footer className="relative w-full overflow-hidden bg-white pt-16 text-[#0A0A0A] md:pt-28">
      {/* Subtle Medora 5-column architectural backdrop lines (15% / 20% / 25% / 25% / 15%) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto flex max-w-[1360px]"
      >
        <div className="h-full w-[15%] border-r border-black/[0.04]" />
        <div className="h-full w-[20%] border-r border-black/[0.04]" />
        <div className="h-full w-[25%] border-r border-black/[0.04]" />
        <div className="h-full w-[25%] border-r border-black/[0.04]" />
        <div className="h-full w-[15%]" />
      </div>

      <Container className="relative z-10">
        <DirectionalReveal direction="up">
          <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="max-w-md text-[28px] font-medium leading-[1.2] tracking-[-0.03em] text-[#0A0A0A] sm:text-[34px] md:text-[40px]">
              Telehealth ESA &amp; psychiatric service dog evaluations built around trust and California law.
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href={APPLY_HREF} arrow>
                Start evaluation
              </ButtonLink>
              <ButtonLink href="/contact/" variant="secondary">
                Let&apos;s Talk
              </ButtonLink>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-7"
          >
            {groups.map((g) => (
              <div key={g.label}>
                <h3 className="mb-4 text-sm font-normal tracking-[-0.01em] text-[#6B6B6B]">
                  {g.label}
                </h3>
                <ul className="space-y-2.5 text-[16px] font-medium text-[#0A0A0A]">
                  {g.items.map((p) => (
                    <li key={p.path}>
                      <Link
                        href={p.path === "/apply/" ? APPLY_HREF : p.path}
                        className="medora-underline-link inline-block rounded py-0.5 transition-opacity duration-200 hover:opacity-70"
                      >
                        {p.navLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          </div>
        </DirectionalReveal>

        {/* Medora-style #F3F1EB horizontal quick-link bar */}
        <div className="mt-14 rounded-xl bg-[#F3F1EB] px-6 py-5 sm:px-8 sm:py-6">
          <ul className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:items-center sm:justify-between">
            {TRUST_BAR_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-2 text-lg font-normal text-[#0A0A0A] transition-opacity hover:opacity-70 md:text-2xl"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom metadata & crisis notice row */}
        <div className="mt-10 flex flex-col gap-4 border-t border-black/8 py-6 text-xs text-[#4D4D4D] md:flex-row md:items-center md:justify-between">
          <p>
            {address.streetAddress}, {address.addressLocality}, {address.addressRegion}{" "}
            {address.postalCode}, USA
            {business.email ? ` · ${business.email}` : ""} · {business.hours}
          </p>
          <p className="font-medium text-[#0A0A0A]">
            &copy; 2027 {SITE_NAME}. All rights reserved.
          </p>
          <p className="max-w-md md:text-right">
            Not legal advice. In crisis? Call or text 988 (Lifeline) or 911.
          </p>
        </div>
      </Container>
    </footer>
  );
}

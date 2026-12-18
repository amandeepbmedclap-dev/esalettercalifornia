import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  StaggerGrid,
  StaggerItem,
} from "@/components/site/reveal";
import { StandardPage } from "@/components/site/page-template";
import { pages, siloLabel } from "@/lib/data";
import { buildMetadata } from "@/lib/metadata";

const PATH = "/sitemap/";
export const metadata = buildMetadata(PATH);

/** HTML sitemap: every indexable page, grouped by silo in Medora cream cards. */
export default function Page() {
  const groups = new Map<string, typeof pages>();
  for (const p of pages.filter((p) => p.indexable)) {
    const label = p.depth === 0 ? "Home" : siloLabel(p.silo);
    groups.set(label, [...(groups.get(label) ?? []), p]);
  }
  return (
    <StandardPage path={PATH}>
      <section aria-label="Site directory">
        <StaggerGrid stagger={0.05} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...groups.entries()].map(([label, items]) => (
            <StaggerItem key={label}>
              <div className="h-full rounded-2xl border border-black/[0.08] bg-[#F3F1EB] p-6">
                <h2 className="mb-4 text-base font-medium tracking-[-0.02em] text-[#0A0A0A]">
                  {label}
                </h2>
                <ul className="divide-y divide-black/[0.06] border-t border-black/[0.06]">
                  {items.map((p) => (
                    <li key={p.path}>
                      <Link
                        href={p.path}
                        className={`group flex items-center justify-between gap-2 py-2.5 text-sm text-[#4D4D4D] transition-colors hover:text-[#0A0A0A] ${
                          p.depth > 1 ? "pl-3" : "font-medium text-[#0A0A0A]"
                        }`}
                      >
                        <span>{p.navLabel}</span>
                        <ArrowUpRight
                          className="size-3.5 shrink-0 opacity-40 transition-opacity group-hover:opacity-100"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </StandardPage>
  );
}

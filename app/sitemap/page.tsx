import Link from "next/link";
import { StandardPage } from "@/components/site/page-template";
import { pages, siloLabel } from "@/lib/data";
import { buildMetadata } from "@/lib/metadata";

const PATH = "/sitemap/";
export const metadata = buildMetadata(PATH);

/** HTML sitemap: every indexable page, grouped by silo. */
export default function Page() {
  const groups = new Map<string, typeof pages>();
  for (const p of pages.filter((p) => p.indexable)) {
    const label = p.depth === 0 ? "Home" : siloLabel(p.silo);
    groups.set(label, [...(groups.get(label) ?? []), p]);
  }
  return (
    <StandardPage path={PATH}>
      <section>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {[...groups.entries()].map(([label, items]) => (
            <div key={label}>
              <h2 className="mb-3 text-lg font-black">{label}</h2>
              <ul className="space-y-1.5">
                {items.map((p) => (
                  <li key={p.path} className={p.depth > 1 ? "pl-3" : undefined}>
                    <Link
                      href={p.path}
                      className="text-[#595AE4] underline-offset-4 hover:underline"
                    >
                      {p.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </StandardPage>
  );
}

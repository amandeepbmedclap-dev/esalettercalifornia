import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { findPage, getPage } from "@/lib/data";

/** Ancestor chain (root first) for a path, following the blueprint's Parent URL. */
export function getTrail(path: string) {
  const chain = [];
  let current = findPage(path);
  while (current) {
    chain.unshift(current);
    current = current.parent ? findPage(current.parent) : undefined;
  }
  return chain;
}

/**
 * Visible breadcrumb, matching the BreadcrumbList JSON-LD (same names, same
 * order, taken from the sheet's "Breadcrumb trail" column).
 */
export function Breadcrumbs({ path }: { path: string }) {
  const page = getPage(path);
  if (page.depth === 0) return null;
  const trail = getTrail(path);
  const names = page.breadcrumb;

  return (
    <nav aria-label="Breadcrumb" className="text-sm font-medium text-[#2B1B3D]/70">
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((p, i) => {
          const last = i === trail.length - 1;
          const name = names[i] ?? p.navLabel;
          return (
            <li key={p.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-[#2B1B3D] font-semibold">
                  {name}
                </span>
              ) : (
                <>
                  <Link
                    href={p.path}
                    className="rounded hover:text-[#595AE4] hover:underline underline-offset-4"
                  >
                    {name}
                  </Link>
                  <ChevronRight aria-hidden className="size-3.5 opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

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
export function Breadcrumbs({ path, light = false }: { path: string; light?: boolean }) {
  const page = getPage(path);
  if (page.depth === 0) return null;
  const trail = getTrail(path);
  const names = page.breadcrumb;

  return (
    <nav aria-label="Breadcrumb" className={light ? "text-xs text-white/75" : "text-xs text-[#4D4D4D]"}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((p, i) => {
          const last = i === trail.length - 1;
          const name = names[i] ?? p.navLabel;
          return (
            <li key={p.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={light ? "font-medium text-white" : "font-medium text-[#0A0A0A]"}>
                  {name}
                </span>
              ) : (
                <>
                  <Link
                    href={p.path}
                    className="rounded underline-offset-4 hover:underline"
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

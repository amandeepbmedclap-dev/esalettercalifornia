import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { findPage } from "@/lib/data";
import { themeFor } from "./theme";

// Kept apart from ui.tsx: it reads the page dataset, and ui.tsx is imported by
// client components, which would otherwise ship that dataset to the browser.

/**
 * Medora editorial guide card with warm icon circle, subtle cream hover surface,
 * and signature hairline divider with expanding neon-lime accent rule.
 */
export function PageCard({
  href,
  title,
  description,
  cta = "Read guide",
  index,
  image,
}: {
  href: string;
  title: string;
  description?: string;
  cta?: string;
  index?: number;
  /** Optional cover photo shown above the card content. */
  image?: { src: string; alt: string };
}) {
  const target = findPage(href);
  const theme = themeFor(target ?? { silo: "Home", path: href });
  const Icon = theme.Icon;
  const num = index !== undefined ? `${String(index + 1).padStart(3, "0")}/` : null;

  return (
    <Link
      href={href}
      className="group flex h-full min-h-[225px] flex-col rounded-2xl border border-black/[0.08] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:bg-[#F3F1EB]/60 focus-visible:outline-offset-4"
    >
      {image && (
        <div className="photo-frame relative -mx-6 -mt-6 mb-6 aspect-[16/10] overflow-hidden rounded-t-2xl bg-[#F3F1EB]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="flex size-11 items-center justify-center rounded-full bg-[#F3F1EB] text-[#0A0A0A] transition-colors duration-300 group-hover:bg-[#F9B649]">
          <Icon aria-hidden className="size-5" />
        </span>
        {num && (
          <span className="font-mono-label text-xs text-[#6B6B6B] transition-colors group-hover:text-[#0A0A0A]">
            {num}
          </span>
        )}
      </div>

      <span className="text-lg font-medium leading-snug tracking-[-0.02em] text-[#0A0A0A] sm:text-xl">
        {title}
      </span>

      {(description ?? target?.seo.description) && (
        <span className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4D4D4D]">
          {description ?? target?.seo.description}
        </span>
      )}

      <div className="mt-auto pt-5">
        <div className="medora-accent-rule mb-3.5" />
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0A0A]">
          <span>{cta}</span>
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}

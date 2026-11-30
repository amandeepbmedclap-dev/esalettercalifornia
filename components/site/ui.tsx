import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { DeckleCard } from "@/components/deckle-card";
import { findPage } from "@/lib/data";
import { themeFor } from "./theme";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Primary / secondary pill buttons (the stitched style from the original design). */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
}) {
  const styles = {
    primary: "btn-stitched bg-[#595AE4] text-white hover:bg-[#4b4cd8]",
    secondary: "border-2 border-[#2B1B3D] bg-transparent text-[#2B1B3D] hover:bg-[#2B1B3D] hover:text-white",
    light: "bg-white text-[#2B1B3D] shadow-sm hover:text-[#595AE4]",
  }[variant];
  const external = /^https?:/.test(href);
  const cls = cx(
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition-all hover:scale-[1.03] active:scale-95",
    styles,
    className,
  );
  return external ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Small uppercase label above headings. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx("text-xs font-extrabold uppercase tracking-[0.18em] text-[#595AE4]", className)}>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
  id?: string;
}) {
  return (
    <div className={cx("mb-10 md:mb-12", center && "mx-auto max-w-2xl text-center")}>
      {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
      <h2 id={id} className="text-3xl font-black tracking-tight text-[#2B1B3D] md:text-4xl lg:text-[42px] lg:leading-[1.1]">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-base font-medium leading-relaxed text-[#2B1B3D]/70 md:text-lg">{intro}</p>
      )}
    </div>
  );
}

/** Wavy-edged link card colored by the target page's silo. */
export function PageCard({
  href,
  title,
  description,
  cta = "Read guide",
}: {
  href: string;
  title: string;
  description?: string;
  cta?: string;
}) {
  const target = findPage(href);
  const theme = themeFor(target ?? { silo: "Home", path: href });
  const Icon = theme.Icon;
  return (
    <Link href={href} className="block h-full rounded-[24px] focus-visible:outline-offset-4">
      <DeckleCard bgColor={theme.bg} borderColor={theme.border} className="h-full min-h-[230px] justify-start">
        <span
          className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-white/80 transition-transform duration-300 group-hover:scale-110"
          style={{ color: theme.text }}
        >
          <Icon aria-hidden className="size-6" />
        </span>
        <span className="text-lg font-black leading-snug text-[#2B1B3D] sm:text-xl">{title}</span>
        {(description ?? target?.seo.description) && (
          <span className="mt-2.5 text-sm font-medium leading-relaxed text-[#2B1B3D]/75">
            {description ?? target?.seo.description}
          </span>
        )}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-extrabold text-[#2B1B3D]">
          {cta}
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </DeckleCard>
    </Link>
  );
}

/** Plain white rounded panel. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "rounded-[28px] border border-[#2B1B3D]/8 bg-white shadow-[0_8px_24px_-12px_rgba(43,27,61,0.12)]",
        // default padding unless the caller sets its own p-*
        !/(^|\s)p-\d/.test(className ?? "") && "p-6 md:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Container({ children, className, narrow }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return (
    <div className={cx("mx-auto w-full px-5 sm:px-8 md:px-12", narrow ? "max-w-4xl" : "max-w-7xl", className)}>
      {children}
    </div>
  );
}

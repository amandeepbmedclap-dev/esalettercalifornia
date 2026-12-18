import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Shared Medora vertical slot-roll label used across primary & secondary pills. */
export function RollingLabel({ children }: { children: ReactNode }) {
  return (
    <span className="medora-btn-label">
      <span className="medora-btn-label-primary">{children}</span>
      <span className="medora-btn-label-secondary" aria-hidden>
        {children}
      </span>
    </span>
  );
}

/**
 * Medora-style CTA Pill:
 * - primary: Neon lime (#F9B649) pill with white circular ↗ arrow badge, vertical text roll & arrow shoot
 * - secondary: Clean white pill with hairline border & vertical text roll
 * - light: Frosted/white pill on dark backgrounds & vertical text roll
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light" | "outlineDark";
  arrow?: boolean;
  className?: string;
}) {
  const isPrimary = variant === "primary";
  const styles = {
    primary: "medora-pill-btn py-1 pl-5 pr-1 text-[16px] md:text-[18px] tracking-[-0.02em] text-[#0A0A0A]",
    secondary:
      "group/btn inline-flex items-center justify-center gap-2.5 rounded-full border border-black/12 bg-white px-6 py-3 text-[15px] font-medium text-[#0A0A0A] transition-all duration-300 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white active:scale-[0.985]",
    light:
      "group/btn inline-flex items-center justify-center gap-2.5 rounded-full bg-white/95 px-6 py-3 text-[15px] font-medium text-[#0A0A0A] backdrop-blur-sm transition-all duration-300 hover:bg-[#F9B649] active:scale-[0.985]",
    outlineDark:
      "group/btn inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-[15px] font-medium text-white backdrop-blur-sm transition-all duration-300 hover:border-white/50 hover:bg-white/20 active:scale-[0.985]",
  }[variant];

  const external = /^https?:/.test(href);
  const cls = cx(styles, className);

  const inner = (
    <>
      <RollingLabel>{children}</RollingLabel>
      {isPrimary && arrow && (
        <span className="medora-arrow-circle size-[38px] shrink-0" aria-hidden>
          <ArrowUpRight className="medora-arrow-primary size-4" strokeWidth={2} />
          <ArrowUpRight className="medora-arrow-secondary size-4" strokeWidth={2} />
        </span>
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Medora small uppercase eyebrow with glowing #F9B649 dot, or glass pill on dark photos. */
export function Eyebrow({
  children,
  light = false,
  pill = false,
  className,
}: {
  children: ReactNode;
  light?: boolean;
  pill?: boolean;
  className?: string;
}) {
  if (pill) {
    return (
      <span
        className={cx(
          "inline-flex items-center gap-2 rounded-full border border-[#fafafa]/20 bg-[#0a0a0a]/30 px-4 py-2 text-[14px] font-normal leading-[1.4] text-[#fafafa]/90 backdrop-blur-[38px]",
          className,
        )}
      >
        <span className="size-1.5 shrink-0 rounded-full bg-[#F9B649]" aria-hidden />
        <span>{children}</span>
      </span>
    );
  }

  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 text-[14px] md:text-[16px] font-normal uppercase leading-[1.3] tracking-[-0.02em]",
        light ? "text-white" : "text-[#0A0A0A]",
        className,
      )}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-[#F9B649]" aria-hidden />
      <span>{children}</span>
    </span>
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
  intro?: ReactNode;
  center?: boolean;
  id?: string;
}) {
  return (
    <div className={cx("mb-10 md:mb-12", center && "mx-auto max-w-2xl text-center")}>
      {eyebrow && <Eyebrow className="mb-3.5">{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className="text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] md:text-[42px]"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-base font-normal leading-relaxed text-[#4D4D4D] md:text-[17px]">
          {intro}
        </p>
      )}
    </div>
  );
}

/** Clean Medora rounded surface panel (white or warm cream). */
export function Panel({
  children,
  cream = false,
  className,
}: {
  children: ReactNode;
  cream?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "rounded-2xl border border-black/[0.08]",
        cream ? "bg-[#F3F1EB]" : "bg-white",
        !/(^|\s)p-\d/.test(className ?? "") && "p-6 md:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Container({
  children,
  className,
  narrow,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={cx(
        "mx-auto w-full px-5 sm:px-8 md:px-12",
        narrow ? "max-w-4xl" : "max-w-[1280px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

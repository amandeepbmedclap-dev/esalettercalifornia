/**
 * Server-renderable scroll effects. They ship no React state or Motion code:
 * entrances are played by the inline script in `lib/reveal-script.ts` (one shared IntersectionObserver
 * + Web Animations), and parallax / word scrubbing use CSS scroll-driven
 * animations. This keeps each page's hydration cost small on mobile.
 */
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "up-left" | "up-right" | "scale" | "none";

/** Encodes an entrance for the reveal script: x, y, scale, delay, duration, blur. */
function revealAttr(x: number, y: number, scale: number, delay: number, duration: number, blur: boolean) {
  return [x, y, scale, delay, duration, blur ? 1 : 0].join(",");
}

/**
 * Medora's appear-on-scroll: fades in while travelling from `distance` px
 * (up / down / left / right / diagonal) or scaling up, once, when in view.
 */
export function DirectionalReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 1.2,
  distance = 150,
  blur = false,
  className = "",
  ...rest
}: {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  distance?: number;
  blur?: boolean;
  className?: string;
} & HTMLAttributes<HTMLDivElement>) {
  const d = distance;
  const y =
    direction === "up" || direction === "up-left" || direction === "up-right"
      ? d
      : direction === "down"
        ? -d
        : direction === "scale"
          ? d * 0.6
          : 0;
  const x =
    direction === "left" || direction === "up-left" ? d : direction === "right" || direction === "up-right" ? -d : 0;

  return (
    <div
      {...rest}
      className={className}
      data-reveal={revealAttr(x, y, direction === "scale" ? 0.8 : 1, delay, duration, blur)}
    >
      {children}
    </div>
  );
}

/** Card entrance: rises (and optionally slides / scales) into place once in view. */
export function ScrollScrubBlock({
  children,
  fromY = 150,
  fromX = 0,
  fromScale = 0.9,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  fromY?: number;
  toY?: number;
  fromX?: number;
  toX?: number;
  fromScale?: number;
  toScale?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="h-full" data-reveal={revealAttr(fromX, fromY, fromScale, delay, 1.2, false)}>
        {children}
      </div>
    </div>
  );
}

/** Container whose `StaggerItem` children rise in one after another. */
export function StaggerGrid({
  children,
  stagger = 0.08,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  stagger?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={className} data-reveal-group={`${stagger},${delay}`}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className = "",
  y = 120,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <div className={className} data-reveal-item={Math.max(y, 60)}>
      {children}
    </div>
  );
}

/** Subtle vertical parallax + scale settle for photos (CSS scroll timeline). */
export function ParallaxMedia({
  children,
  overlay,
  className = "",
}: {
  children: ReactNode;
  overlay?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="parallax-media absolute inset-0">{children}</div>
      {overlay}
    </div>
  );
}

/** Words darken one by one as the paragraph scrolls through the viewport. */
export function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(/\s+/);
  return (
    <p className={`word-reveal ${className}`}>
      {words.map((word, index) => {
        const start = (index / words.length) * 0.92;
        const end = Math.min(1, start + 0.08);
        return (
          <span
            key={`${word}-${index}`}
            className="word-reveal-word"
            style={{ "--wr-range": `cover ${(12 + start * 36).toFixed(1)}% cover ${(12 + end * 36).toFixed(1)}%` } as CSSProperties}
          >
            {word}
            {index < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}

/**
 * Medora's 5-column white stepped curtain (15 / 20 / 25 / 25 / 15 %) that
 * rises at different speeds over the bottom seam of its section. Driven by a
 * CSS view timeline on the nearest `.curtain-host` ancestor; `range` maps the
 * section's scroll position to the rise (CSS `animation-range` syntax).
 * Ranges are offsets into `cover` (0 = section top at the viewport bottom),
 * so `cover 100vh` means "section top at the viewport top" whatever the
 * section's height; the named entry / contain ranges shift when a section is
 * shorter than the window, which raised the hero curtain on page load.
 */
const CURTAIN_COLUMNS = [
  { width: "w-[15%]", end: "-32%" },
  { width: "w-[20%]", end: "-48%" },
  { width: "w-[25%]", end: "-84%" },
  { width: "w-[25%]", end: "-48%" },
  { width: "w-[15%]", end: "-26%" },
] as const;

export function StepCurtain({
  heightClass = "h-[78%]",
  className = "z-[6]",
  range,
}: {
  heightClass?: string;
  className?: string;
  range: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 bottom-0 flex ${heightClass} items-end overflow-hidden ${className}`}
      style={{ "--curtain-range": range } as CSSProperties}
    >
      {CURTAIN_COLUMNS.map((col) => (
        <div
          key={col.width + col.end}
          className={`curtain-col ${col.width} relative top-full h-full bg-white outline outline-1 outline-white`}
          style={{ "--curtain-end": col.end } as CSSProperties}
        />
      ))}
    </div>
  );
}

/** Full-bleed hero frame whose stepped curtain rises as the hero scrolls away. */
export function HeroScrollFrame({
  children,
  className = "",
  curtainHeightClass = "h-36",
  curtainClassName = "z-[6]",
}: {
  children: ReactNode;
  className?: string;
  curtainHeightClass?: string;
  curtainClassName?: string;
}) {
  return (
    <div className={`curtain-host relative w-full overflow-hidden bg-[#0A0A0A] ${className}`}>
      <div className="relative w-full">{children}</div>
      <StepCurtain heightClass={curtainHeightClass} className={curtainClassName} range="cover 100vh cover 100%" />
    </div>
  );
}

/** Row that scales and brightens as it passes the middle of the viewport. */
export function ServiceScaleRow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`focus-scale-row ${className}`}>{children}</div>;
}

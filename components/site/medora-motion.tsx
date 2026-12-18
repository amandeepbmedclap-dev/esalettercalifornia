"use client";

import { useRef, type ReactNode } from "react";
import {
  m,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

export const MEDORA_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Exact 5-column column widths measured from Medora's Overlap Detailing
 * (214, 285, 356, 356, 214 at 1425px -> 15% / 20% / 25% / 25% / 15%)
 * rising asynchronously at stepped vertical speeds on scroll.
 */
const STEP_COLUMNS = [
  { widthClass: "w-[15%]", endY: "-32%" },
  { widthClass: "w-[20%]", endY: "-48%" },
  { widthClass: "w-[25%]", endY: "-84%" },
  { widthClass: "w-[25%]", endY: "-48%" },
  { widthClass: "w-[15%]", endY: "-26%" },
] as const;

export function SteppedOverlapCurtain({
  progress,
  heightClass = "h-[78%]",
  className = "z-[6]",
}: {
  progress: MotionValue<number>;
  heightClass?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const smoothProgress = useSpring(progress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.0005,
  });

  const y0 = useTransform(smoothProgress, [0, 1], ["0%", STEP_COLUMNS[0].endY]);
  const y1 = useTransform(smoothProgress, [0, 1], ["0%", STEP_COLUMNS[1].endY]);
  const y2 = useTransform(smoothProgress, [0, 1], ["0%", STEP_COLUMNS[2].endY]);
  const y3 = useTransform(smoothProgress, [0, 1], ["0%", STEP_COLUMNS[3].endY]);
  const y4 = useTransform(smoothProgress, [0, 1], ["0%", STEP_COLUMNS[4].endY]);
  const ys = [y0, y1, y2, y3, y4];

  if (reduce) {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-12 items-end overflow-hidden"
      >
        <div className="h-4 w-[15%] bg-white outline outline-1 outline-white" />
        <div className="h-7 w-[20%] bg-white outline outline-1 outline-white" />
        <div className="h-12 w-[25%] bg-white outline outline-1 outline-white" />
        <div className="h-7 w-[25%] bg-white outline outline-1 outline-white" />
        <div className="h-3 w-[15%] bg-white outline outline-1 outline-white" />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 bottom-0 flex ${heightClass} items-end overflow-hidden ${className}`}
    >
      {STEP_COLUMNS.map((col, idx) => (
        <m.div
          key={idx}
          style={{ y: ys[idx] }}
          className={`${col.widthClass} relative top-full h-full bg-white outline outline-1 outline-white will-change-transform`}
        />
      ))}
    </div>
  );
}

/**
 * 3-card 3D perspective photo trio closely matching Medora's "WHO WE ARE"
 * scroll-linked unfold: starts clustered & strongly tilted in perspective(1200px),
 * then opens flat into a crisp 3-column grid as you scroll through the section.
 */
export function PerspectiveTrio({
  cards,
}: {
  cards: { key: string; node: ReactNode }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.96", "center 0.48"],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], ["46%", "0%"]);
  const leftScale = useTransform(scrollYProgress, [0, 1], [0.62, 1]);
  const leftRotate = useTransform(scrollYProgress, [0, 1], [-8, 0]);
  const leftRotateY = useTransform(scrollYProgress, [0, 1], [68, 0]);

  const centerX = useTransform(scrollYProgress, [0, 1], ["8%", "0%"]);
  const centerScale = useTransform(scrollYProgress, [0, 1], [0.62, 1]);
  const centerSkewX = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const centerRotateY = useTransform(scrollYProgress, [0, 1], [68, 0]);

  const rightX = useTransform(scrollYProgress, [0, 1], ["-46%", "0%"]);
  const rightScale = useTransform(scrollYProgress, [0, 1], [0.62, 1]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [8, 0]);
  const rightRotateY = useTransform(scrollYProgress, [0, 1], [68, 0]);

  const cardTransforms = [
    { x: leftX, scale: leftScale, rotate: leftRotate, rotateY: leftRotateY, transformPerspective: 1200 },
    { x: centerX, scale: centerScale, skewX: centerSkewX, rotateY: centerRotateY, transformPerspective: 1200 },
    { x: rightX, scale: rightScale, rotate: rightRotate, rotateY: rightRotateY, transformPerspective: 1200 },
  ];

  return (
    <div
      ref={ref}
      className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3 md:mt-16 md:gap-6 [perspective:1200px]"
    >
      {cards.map((card, i) => (
        <m.div
          key={card.key}
          style={reduce ? undefined : cardTransforms[i]}
          whileHover={reduce ? undefined : { y: -6, scale: 1.02 }}
          transition={{ duration: 0.4, ease: MEDORA_EASE }}
          className="origin-center will-change-transform"
        >
          {card.node}
        </m.div>
      ))}
    </div>
  );
}

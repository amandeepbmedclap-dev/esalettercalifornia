"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Loads only Motion's DOM-animation features (animate, exit, variants,
 * hover / tap / in-view). The site uses no layout or drag animations, so the
 * much larger full feature bundle is never shipped. Every Motion element must
 * be an `m.*` component for this to apply.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

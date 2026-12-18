"use client";

import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Medora-calibrated global motion wrapper:
 * - Enforces user reduced-motion preference sitewide via MotionConfig
 * - Uses opacity-only route entrance so NO CSS transform ancestor can ever break
 *   child `position: sticky` scroll showcases or article sidebars.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={reduce ? false : { opacity: 0.94 }}
          animate={{ opacity: 1 }}
          transition={reduce ? { duration: 0 } : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-full flex-1 flex-col"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}

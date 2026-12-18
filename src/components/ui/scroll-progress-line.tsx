"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";

/** Thin 2px gold sun-arc scroll progress indicator fixed at the top of the viewport. */
export function ScrollProgressLine() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gold"
    />
  );
}

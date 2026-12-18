"use client";

import * as React from "react";
import Lenis from "lenis";
import { MotionConfig, useReducedMotion } from "motion/react";
import { Toaster } from "sonner";

function LenisSmoothScroll() {
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LenisSmoothScroll />
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "var(--paper-elevated)",
            color: "var(--ink)",
            border: "1px solid var(--rule-strong)",
            borderRadius: "2px",
            fontFamily: "var(--font-sans)",
          },
        }}
      />
    </MotionConfig>
  );
}

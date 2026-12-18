"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";

/**
 * Mobile bottom CTA bar ("Get quotes") that appears after scrolling past the hero
 * and hides when the final CTA band enters view.
 */
export function MobileStickyCta() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [heroPast, setHeroPast] = React.useState(false);
  const [nearFooter, setNearFooter] = React.useState(false);

  React.useEffect(() => {
    const heroEl = document.getElementById("hero-section");
    const finalEl = document.getElementById("final-cta");
    if (!heroEl) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        setHeroPast(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.05 },
    );
    heroObserver.observe(heroEl);

    let finalObserver: IntersectionObserver | null = null;
    if (finalEl) {
      finalObserver = new IntersectionObserver(
        ([entry]) => {
          setNearFooter(entry.isIntersecting);
        },
        { threshold: 0.05 },
      );
      finalObserver.observe(finalEl);
    }

    return () => {
      heroObserver.disconnect();
      finalObserver?.disconnect();
    };
  }, []);

  const visible = heroPast && !nearFooter;

  return (
    <motion.div
      initial={false}
      animate={
        visible
          ? { y: 0, opacity: 1 }
          : { y: prefersReducedMotion ? 0 : 84, opacity: 0 }
      }
      transition={{
        duration: prefersReducedMotion ? 0 : 0.24,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-rule-strong bg-paper px-4 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden"
      style={{
        pointerEvents: visible ? "auto" : "none",
        visibility: visible ? "visible" : "hidden",
      }}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-ink">
            Free for homeowners
          </p>
          <p className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
            Up to 3 standard offers
          </p>
        </div>
        <Button asChild size="default" className="shrink-0">
          <Link href="/request" tabIndex={visible ? 0 : -1}>
            <span>Get quotes</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </motion.div>
  );
}

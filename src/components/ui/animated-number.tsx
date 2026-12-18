"use client";

import * as React from "react";
import { animate, useMotionValue, useReducedMotion } from "motion/react";

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  className?: string;
}

/** Smoothly tweens numeric readouts in Geist Mono; renders immediately under reduced motion. */
export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  locale = "en-PK",
  className,
}: AnimatedNumberProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const motionVal = useMotionValue(value);
  const [display, setDisplay] = React.useState(value);

  React.useEffect(() => {
    if (prefersReducedMotion) {
      motionVal.set(value);
      setDisplay(value);
      return;
    }

    const controls = animate(motionVal, value, {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [value, prefersReducedMotion, motionVal]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString(locale);

  return (
    <span className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

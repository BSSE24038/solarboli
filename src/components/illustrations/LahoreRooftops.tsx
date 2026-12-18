"use client";

import * as React from "react";
import {
  animate,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { getSunPointOnArc, sampleSunArc } from "@/lib/sun-arc";
import {
  BackSkylineLayer,
  FrontSkylineLayer,
  MidSkylineLayer,
  ScrollSun,
} from "@/components/illustrations/rooftop-layers";

const INTRO_SESSION_KEY = "solarboli_hero_intro";
const { tValues, xValues, yValues } = sampleSunArc(24);
const MID_ARC_POINT = getSunPointOnArc(0.5);

interface ScrollBinderProps {
  heroEl: HTMLElement;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}

/** Binds Motion's useScroll only after heroEl is mounted so target ref is never null. */
function HeroScrollBinder({ heroEl, progress, reducedMotion }: ScrollBinderProps) {
  const heroRef = React.useRef<HTMLElement>(heroEl);
  heroRef.current = heroEl;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start 76px", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    progress.set(reducedMotion ? 0.5 : clamped);
    heroEl.style.setProperty(
      "--hero-sky-t",
      (reducedMotion ? 0.5 : clamped).toFixed(4),
    );
  });

  React.useEffect(() => {
    const initial = reducedMotion ? 0.5 : Math.max(0, Math.min(1, scrollYProgress.get()));
    progress.set(initial);
    heroEl.style.setProperty("--hero-sky-t", initial.toFixed(4));
  }, [heroEl, progress, reducedMotion, scrollYProgress]);

  return null;
}

interface LahoreRooftopsProps {
  /** ID of the outer Hero section so scroll progress and --hero-sky-t bind to the whole hero. */
  targetId: string;
}

/**
 * Full-width inline SVG of a 3-layer Lahore rooftop skyline with a scroll-linked
 * quadratic-Bézier sun arc, panel highlight sweep, and depth parallax.
 */
export function LahoreRooftops({ targetId }: LahoreRooftopsProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [heroEl, setHeroEl] = React.useState<HTMLElement | null>(null);
  const sunProgress = useMotionValue(prefersReducedMotion ? 0.5 : 0);

  React.useEffect(() => {
    const el = document.getElementById(targetId);
    if (el) setHeroEl(el);
  }, [targetId]);

  // One-time per-session sunrise intro (skippable by click or key)
  const introRiseY = useMotionValue(0);
  const introOpacity = useMotionValue(1);

  React.useEffect(() => {
    if (prefersReducedMotion) {
      introRiseY.set(0);
      introOpacity.set(1);
      sunProgress.set(0.5);
      return;
    }

    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    } catch {
      alreadyPlayed = false;
    }

    if (alreadyPlayed) {
      document.documentElement.setAttribute("data-hero-intro", "skip");
      introRiseY.set(0);
      introOpacity.set(1);
      return;
    }

    introRiseY.set(135);
    introOpacity.set(0.15);

    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Storage unavailable (private browsing / sandbox)
    }

    const riseAnim = animate(introRiseY, 0, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    });
    const fadeAnim = animate(introOpacity, 1, {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    });

    const skipIntro = () => {
      riseAnim.stop();
      fadeAnim.stop();
      introRiseY.set(0);
      introOpacity.set(1);
      document.documentElement.setAttribute("data-hero-intro", "skip");
    };

    window.addEventListener("pointerdown", skipIntro, { once: true });
    window.addEventListener("keydown", skipIntro, { once: true });

    return () => {
      riseAnim.stop();
      fadeAnim.stop();
      window.removeEventListener("pointerdown", skipIntro);
      window.removeEventListener("keydown", skipIntro);
    };
  }, [prefersReducedMotion, introRiseY, introOpacity, sunProgress]);

  // Sun position along quadratic Bézier arc
  const arcSunX = useTransform(sunProgress, tValues, xValues);
  const arcSunY = useTransform(sunProgress, tValues, yValues);
  const combinedSunY = useTransform(
    [arcSunY, introRiseY],
    ([ay, ry]) => (ay as number) + (ry as number),
  );

  // Parallax layers (0.15x, 0.30x, 0.50x) translateY only
  const backY = useTransform(sunProgress, [0, 1], [0, -18]);
  const midY = useTransform(sunProgress, [0, 1], [0, -36]);
  const frontY = useTransform(sunProgress, [0, 1], [0, -60]);

  // Subtle gold highlight sweep on rooftop panels as sun passes above their x-range
  const leftPanelSheen = useTransform(arcSunX, [120, 230, 420], [0.28, 0.42, 0.08]);
  const centerPanelSheen = useTransform(arcSunX, [460, 700, 920], [0.06, 0.4, 0.1]);
  const midPanelSheen = useTransform(arcSunX, [760, 995, 1120], [0.05, 0.36, 0.12]);
  const rightPanelSheen = useTransform(arcSunX, [820, 1060], [0.05, 0.34]);

  return (
    <div className="pointer-events-none relative w-full select-none overflow-hidden">
      {heroEl && (
        <HeroScrollBinder
          heroEl={heroEl}
          progress={sunProgress}
          reducedMotion={prefersReducedMotion}
        />
      )}
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMax slice"
        className="block h-[31svh] w-full sm:h-[34svh] lg:h-[35svh]"
        role="img"
        aria-label="Line-art skyline of Lahore rooftops with water tanks, satellite dishes, rooftop solar panels, and the sun arcing overhead"
      >
        {/* Sun travels behind the skyline */}
        <ScrollSun
          x={prefersReducedMotion ? MID_ARC_POINT.x : arcSunX}
          y={prefersReducedMotion ? MID_ARC_POINT.y : combinedSunY}
          opacity={prefersReducedMotion ? 1 : introOpacity}
          reducedMotion={prefersReducedMotion}
        />

        {/* 3 depth skyline layers */}
        <BackSkylineLayer y={prefersReducedMotion ? 0 : backY} />
        <MidSkylineLayer
          y={prefersReducedMotion ? 0 : midY}
          midPanelSheen={prefersReducedMotion ? 0.14 : midPanelSheen}
        />
        <FrontSkylineLayer
          y={prefersReducedMotion ? 0 : frontY}
          leftPanelSheen={prefersReducedMotion ? 0.14 : leftPanelSheen}
          centerPanelSheen={prefersReducedMotion ? 0.22 : centerPanelSheen}
          rightPanelSheen={prefersReducedMotion ? 0.14 : rightPanelSheen}
        />
      </svg>
    </div>
  );
}

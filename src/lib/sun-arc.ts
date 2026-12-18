/**
 * Quadratic Bézier math for the Lahore rooftop sun trajectory.
 * Computed in JS/Motion rather than CSS offset-path for consistent Safari behavior.
 *
 * ViewBox coordinate system: 1440 x 520.
 * p0: low-left horizon behind skyline
 * p1: high upper-center control point
 * p2: high-center-right midday endpoint
 */
export interface Point2D {
  x: number;
  y: number;
}

export const SUN_ARC = {
  p0: { x: 155, y: 392 },
  p1: { x: 565, y: 28 },
  p2: { x: 1060, y: 112 },
} as const;

/** Evaluate B(t) = (1-t)^2 * P0 + 2(1-t)t * P1 + t^2 * P2 for t in [0, 1]. */
export function getSunPointOnArc(t: number): Point2D {
  const clamped = Math.max(0, Math.min(1, t));
  const inv = 1 - clamped;
  const x =
    inv * inv * SUN_ARC.p0.x +
    2 * inv * clamped * SUN_ARC.p1.x +
    clamped * clamped * SUN_ARC.p2.x;
  const y =
    inv * inv * SUN_ARC.p0.y +
    2 * inv * clamped * SUN_ARC.p1.y +
    clamped * clamped * SUN_ARC.p2.y;
  return { x, y };
}

/**
 * Pre-sample the quadratic Bézier curve into parallel arrays so Motion's
 * useTransform(scrollProgress, tValues, xValues / yValues) stays smooth and GPU-bound.
 */
export function sampleSunArc(steps = 24): {
  tValues: number[];
  xValues: number[];
  yValues: number[];
} {
  const tValues: number[] = [];
  const xValues: number[] = [];
  const yValues: number[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const pt = getSunPointOnArc(t);
    tValues.push(t);
    xValues.push(Number(pt.x.toFixed(2)));
    yValues.push(Number(pt.y.toFixed(2)));
  }

  return { tValues, xValues, yValues };
}

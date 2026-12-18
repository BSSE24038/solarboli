import "server-only";

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_SUBMISSIONS_PER_WINDOW = 5;

const submissionBuckets = new Map<string, number[]>();

/**
 * Simple in-memory per-IP rate limiter (5 submissions per 10 minutes).
 * Note: per-instance on serverless runtimes, paired with honeypot and time checks.
 */
export function isRateLimited(key: string, now = Date.now()): boolean {
  const existing = submissionBuckets.get(key) ?? [];
  const recent = existing.filter((ts) => now - ts < WINDOW_MS);

  if (recent.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    submissionBuckets.set(key, recent);
    return true;
  }

  recent.push(now);
  submissionBuckets.set(key, recent);
  return false;
}

import "server-only";
import { hasSupabaseEnv } from "@/lib/supabase/server";

/**
 * Explicit server-only demo / no-database mode check.
 * - Returns true when SOLARBOLI_DEMO_MODE === "1".
 * - Also returns true automatically when Supabase env vars are not configured
 *   (unless SOLARBOLI_DEMO_MODE === "0" is explicitly set, e.g. in tests),
 *   so deployments without Supabase work cleanly out of the box.
 */
export function isDemoMode(): boolean {
  const envObj = globalThis.process?.env as
    | Record<string, string | undefined>
    | undefined;
  const flag = envObj?.["SOLARBOLI_DEMO_MODE"]?.trim();
  if (flag === "1") return true;
  if (flag === "0") return false;

  return !hasSupabaseEnv();
}

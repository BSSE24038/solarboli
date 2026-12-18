import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { isDemoMode } from "@/lib/demo-mode";

/**
 * True when real (non-placeholder) Supabase server environment variables are configured.
 */
export function hasSupabaseEnv(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return false;
  if (
    url.includes("your-project-ref") ||
    serviceKey.includes("your-service-role-key")
  ) {
    return false;
  }
  return url.startsWith("https://") || url.startsWith("http://");
}

/**
 * Server-only Supabase admin client using SUPABASE_SERVICE_ROLE_KEY.
 * Returns null when env vars are not configured so callers can fail gracefully.
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  if (!hasSupabaseEnv()) {
    if (!isDemoMode()) {
      console.error(
        "[supabase/server] Supabase env missing and demo mode off: set SOLARBOLI_DEMO_MODE=1 or add Supabase keys",
      );
    }
    return null;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!.trim();

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

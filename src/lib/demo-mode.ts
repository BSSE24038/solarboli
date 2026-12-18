import "server-only";

/**
 * Explicit server-only demo mode flag for instructor/course presentations.
 * Separate from offline E2E mock flags; when "1", forms validate and run
 * anti-spam checks but skip Supabase writes without logging missing-env errors.
 */
export function isDemoMode(): boolean {
  const envObj = globalThis.process?.env as
    | Record<string, string | undefined>
    | undefined;
  return envObj?.["SOLARBOLI_DEMO_MODE"]?.trim() === "1";
}

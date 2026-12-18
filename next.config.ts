import type { NextConfig } from "next";

/**
 * Compile-time lock for offline E2E mock DB mode:
 * Enabled ONLY when BOTH NODE_ENV === "test" and SOLARBOLI_E2E_BUILD === "1"
 * outside Vercel / production environments. Any standard `next build`
 * compiles `__SOLARBOLI_E2E_ALLOWED` to `"0"`, stripping the mock path.
 */
const buildNodeEnv = process.env.NODE_ENV || "production";
const isE2eBuildAllowed =
  buildNodeEnv === "test" &&
  process.env.SOLARBOLI_E2E_BUILD === "1" &&
  !process.env.VERCEL &&
  !process.env.VERCEL_ENV;

const nextConfig: NextConfig = {
  env: {
    SOLARBOLI_E2E_ALLOWED: isE2eBuildAllowed ? "1" : "0",
    SOLARBOLI_BUILD_NODE_ENV: buildNodeEnv,
  },
};

export default nextConfig;

import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: /.*\.spec\.ts$/,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 45 * 1000,
  expect: {
    timeout: 10 * 1000,
  },
  reporter: [["list"]],
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "mobile",
      use: {
        ...devices["Pixel 5"],
        viewport: { width: 375, height: 812 },
      },
    },
  ],
  webServer: {
    command:
      'node -e "require(\'fs\').rmSync(\'.next\',{recursive:true,force:true})" && npm run build && npm run start -- -p 3100',
    url: "http://127.0.0.1:3100",
    reuseExistingServer: false,
    timeout: 180 * 1000,
    env: {
      NODE_ENV: "test",
      SOLARBOLI_E2E_BUILD: "1",
      E2E_MOCK_DB: "1",
      SOLARBOLI_DEMO_MODE: "0",
      NEXT_PUBLIC_SITE_URL: "http://127.0.0.1:3100",
    },
  },
});

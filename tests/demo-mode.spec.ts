import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { spawn, type ChildProcess } from "node:child_process";

async function startNextServer(
  port: number,
  envOverrides: Record<string, string | undefined>,
): Promise<{ proc: ChildProcess; logs: string[] }> {
  const logs: string[] = [];
  const childEnv: NodeJS.ProcessEnv = {
    ...process.env,
    NEXT_PUBLIC_SITE_URL: `http://127.0.0.1:${port}`,
  };

  delete childEnv.NEXT_PUBLIC_SUPABASE_URL;
  delete childEnv.SUPABASE_SERVICE_ROLE_KEY;
  delete childEnv.E2E_MOCK_DB;
  delete childEnv.SOLARBOLI_DEMO_MODE;

  for (const [k, v] of Object.entries(envOverrides)) {
    if (v === undefined) {
      delete childEnv[k];
    } else {
      childEnv[k] = v;
    }
  }

  const nextBin = require.resolve("next/dist/bin/next");
  const proc = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
    cwd: process.cwd(),
    env: childEnv,
    stdio: ["ignore", "pipe", "pipe"],
  });

  proc.stdout?.on("data", (chunk) => logs.push(chunk.toString()));
  proc.stderr?.on("data", (chunk) => logs.push(chunk.toString()));

  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/`);
      if (res.status === 200) return { proc, logs };
    } catch {
      // Waiting for Next server boot
    }
    await new Promise((r) => setTimeout(r, 300));
  }

  proc.kill();
  throw new Error(
    `Server on port ${port} failed to start:\n${logs.join("")}`,
  );
}

async function stopServer(proc: ChildProcess | undefined) {
  if (!proc || proc.killed) return;
  proc.kill("SIGTERM");
  await new Promise((r) => setTimeout(r, 400));
  if (!proc.killed) proc.kill("SIGKILL");
}

test.describe("SOLARBOLI_DEMO_MODE=1 (no Supabase env, no E2E mock)", () => {
  const DEMO_URL = "http://127.0.0.1:3101";
  let demoProc: ChildProcess | undefined;
  let demoServerLogs: string[] = [];

  test.beforeAll(async () => {
    const started = await startNextServer(3101, {
      SOLARBOLI_DEMO_MODE: "1",
    });
    demoProc = started.proc;
    demoServerLogs = started.logs;
  });

  test.afterAll(async () => {
    await stopServer(demoProc);
  });

  test("no top demo banner renders and home page passes axe", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    await page.goto(DEMO_URL);

    await expect(
      page.getByText(/Demo version for course presentation/i),
    ).toHaveCount(0);

    await page.waitForTimeout(950);
    const axe = await new AxeBuilder({ page }).analyze();
    const serious = axe.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(serious).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test("/request full submit shows clean success without demo text, Supabase call, or console errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const supabaseRequests: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));
    page.on("request", (req) => {
      if (req.url().includes("supabase")) supabaseRequests.push(req.url());
    });

    await page.goto(`${DEMO_URL}/request`);
    await page.waitForTimeout(3300);

    await page.getByLabel(/Area or housing society/i).fill("Central Lahore");
    await page.getByRole("button", { name: /^Next$/i }).click();

    await page.getByLabel(/I own this house/i).check();
    await page.getByRole("button", { name: /^Next$/i }).click();

    await page.getByLabel(/Average monthly electricity bill/i).fill("35000");
    await page.getByRole("button", { name: /^Next$/i }).click();

    await page.getByRole("button", { name: /^Next$/i }).click();

    await page.getByLabel(/WhatsApp number/i).fill("0300 1234567");
    await page.getByLabel(/I agree to be contacted on WhatsApp/i).check();
    await page.getByRole("button", { name: /Submit request/i }).click();

    const status = page.getByRole("status");
    await expect(
      status.getByRole("heading", { name: /^Submitted successfully\.$/i }),
    ).toBeVisible();
    await expect(status).not.toContainText(/demo/i);
    await expect(status).not.toContainText(/not saved/i);
    await expect(status.locator("ul")).toHaveCount(0);

    expect(supabaseRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
    expect(demoServerLogs.join("")).not.toContain(
      "Supabase env missing and demo mode off",
    );
  });

  test("/installers full submit shows clean success without demo text, Supabase call, or console errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const supabaseRequests: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));
    page.on("request", (req) => {
      if (req.url().includes("supabase")) supabaseRequests.push(req.url());
    });

    await page.goto(`${DEMO_URL}/installers`);
    await page.waitForTimeout(3300);

    await page.getByLabel(/Company name/i).fill("Lahore Solar Co");
    await page.getByLabel(/Contact person name/i).fill("Amina Tariq");
    await page.getByLabel(/WhatsApp number/i).fill("0300 1234567");
    await page.getByLabel(/Areas of Lahore served/i).fill("Central Lahore");
    await page.getByLabel(/Approximate installs per month/i).fill("5");
    await page.getByLabel(/I confirm these details are accurate/i).check();
    await page
      .getByRole("button", { name: /Submit installer application/i })
      .click();

    const status = page.getByRole("status");
    await expect(
      status.getByRole("heading", { name: /^Submitted successfully\.$/i }),
    ).toBeVisible();
    await expect(status).not.toContainText(/demo/i);
    await expect(status).not.toContainText(/not saved/i);
    await expect(status.locator("ul")).toHaveCount(0);

    expect(supabaseRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
    expect(demoServerLogs.join("")).not.toContain(
      "Supabase env missing and demo mode off",
    );
  });
});

test.describe("Zero-env deploy & strict non-demo error fallback", () => {
  const NO_ENV_URL = "http://127.0.0.1:3102";
  let noEnvProc: ChildProcess | undefined;
  let noEnvLogs: string[] = [];

  test.beforeAll(async () => {
    const started = await startNextServer(3102, {
      SOLARBOLI_DEMO_MODE: "0",
    });
    noEnvProc = started.proc;
    noEnvLogs = started.logs;
  });

  test.afterAll(async () => {
    await stopServer(noEnvProc);
  });

  test("strict SOLARBOLI_DEMO_MODE=0 without Supabase keys shows friendly error while preserving data", async ({
    page,
  }) => {
    await page.goto(`${NO_ENV_URL}/installers`);
    await page.waitForTimeout(3300);

    await page.getByLabel(/Company name/i).fill("Live Env Check Co");
    await page.getByLabel(/Contact person name/i).fill("Usman Ali");
    await page.getByLabel(/WhatsApp number/i).fill("03001234567");
    await page.getByLabel(/Areas of Lahore served/i).fill("South Lahore");
    await page.getByLabel(/Approximate installs per month/i).fill("4");
    await page.getByLabel(/I confirm these details are accurate/i).check();

    const submitBtn = page.getByRole("button", {
      name: /Submit installer application/i,
    });
    await submitBtn.click();

    await expect(
      page
        .getByRole("alert")
        .getByText(/Something went wrong, please try again\./i),
    ).toBeVisible();
    await expect(submitBtn).toBeEnabled();
    await expect(page.getByLabel(/Company name/i)).toHaveValue(
      "Live Env Check Co",
    );
    expect(noEnvLogs.join("")).toContain(
      "Supabase env missing and demo mode off: set SOLARBOLI_DEMO_MODE=1 or add Supabase keys",
    );
  });

  test("Vercel-style zero env vars succeeds on /request and /installers with Submitted successfully", async ({
    page,
  }) => {
    const started = await startNextServer(3105, {});
    try {
      // /request
      await page.goto("http://127.0.0.1:3105/request");
      await page.waitForTimeout(3300);
      await page.getByLabel(/Area or housing society/i).fill("Central Lahore");
      await page.getByRole("button", { name: /^Next$/i }).click();
      await page.getByLabel(/I own this house/i).check();
      await page.getByRole("button", { name: /^Next$/i }).click();
      await page.getByLabel(/Average monthly electricity bill/i).fill("35000");
      await page.getByRole("button", { name: /^Next$/i }).click();
      await page.getByRole("button", { name: /^Next$/i }).click();
      await page.getByLabel(/WhatsApp number/i).fill("03001234567");
      await page.getByLabel(/I agree to be contacted on WhatsApp/i).check();
      await page.getByRole("button", { name: /Submit request/i }).click();
      await expect(
        page.getByRole("status").getByRole("heading", {
          name: /^Submitted successfully\.$/i,
        }),
      ).toBeVisible();

      // /installers
      await page.goto("http://127.0.0.1:3105/installers");
      await page.waitForTimeout(3300);
      await page.getByLabel(/Company name/i).fill("Zero Env Solar Co");
      await page.getByLabel(/Contact person name/i).fill("Usman Ali");
      await page.getByLabel(/WhatsApp number/i).fill("03001234567");
      await page.getByLabel(/Areas of Lahore served/i).fill("South Lahore");
      await page.getByLabel(/Approximate installs per month/i).fill("4");
      await page.getByLabel(/I confirm these details are accurate/i).check();
      await page
        .getByRole("button", { name: /Submit installer application/i })
        .click();

      await expect(
        page.getByRole("status").getByRole("heading", {
          name: /^Submitted successfully\.$/i,
        }),
      ).toBeVisible();
    } finally {
      await stopServer(started.proc);
    }
  });
});

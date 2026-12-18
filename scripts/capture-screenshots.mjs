import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:3100";
const OUT_DIR = path.join(process.cwd(), "tests", "screenshots");

const ROUTES = [
  { slug: "home", route: "/" },
  { slug: "request", route: "/request" },
  { slug: "installers", route: "/installers" },
  { slug: "net-billing", route: "/net-billing" },
  { slug: "privacy", route: "/privacy" },
  { slug: "terms", route: "/terms" },
];

const WIDTHS = [375, 768, 1440];
const SCHEMES = ["light", "dark"];

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // 1. Download OG image -> tests/screenshots/og.png
  const ogRes = await fetch(`${BASE_URL}/opengraph-image`);
  if (!ogRes.ok) {
    throw new Error(`Failed to fetch /opengraph-image: ${ogRes.status}`);
  }
  const ogBuf = Buffer.from(await ogRes.arrayBuffer());
  fs.writeFileSync(path.join(OUT_DIR, "og.png"), ogBuf);
  console.log("Saved og.png");

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  // 2. Capture all 6 routes x 3 widths x 2 schemes
  for (const scheme of SCHEMES) {
    await page.emulateMedia({ colorScheme: scheme });
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      for (const item of ROUTES) {
        await page.goto(`${BASE_URL}${item.route}`, { waitUntil: "networkidle" });
        await page.waitForTimeout(900);
        const filename = `${item.slug}-${width}-${scheme}.png`;
        await page.screenshot({
          path: path.join(OUT_DIR, filename),
          fullPage: true,
        });
        console.log(`Saved ${filename}`);
      }
    }
  }

  // 3. Targeted states on desktop (1440x900)
  await page.setViewportSize({ width: 1440, height: 900 });

  for (const scheme of SCHEMES) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(950);
    await page.screenshot({
      path: path.join(OUT_DIR, `hero-desktop-${scheme}.png`),
      fullPage: false,
    });
    console.log(`Saved hero-desktop-${scheme}.png`);
  }

  // Section 02 steps 1, 3, and 6
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await page.locator("#how-it-works").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);

  for (const stepNum of [1, 3, 6]) {
    const tab = page.getByRole("tab", {
      name: new RegExp(`Step 0${stepNum}:`, "i"),
    });
    await tab.click();
    await page.waitForTimeout(550);
    await page.screenshot({
      path: path.join(OUT_DIR, `section02-step${stepNum}.png`),
      fullPage: false,
    });
    console.log(`Saved section02-step${stepNum}.png`);
  }

  // Section 03 with "Highlight differences" ON (scroll clear of sticky header)
  const offerSection = page.locator("#offer-demo");
  await offerSection.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -84));
  await page.waitForTimeout(300);
  await page.getByRole("switch", { name: /Highlight differences/i }).click();
  await page.waitForTimeout(250);
  await offerSection.screenshot({
    path: path.join(OUT_DIR, "section03-highlight.png"),
  });
  console.log("Saved section03-highlight.png");

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

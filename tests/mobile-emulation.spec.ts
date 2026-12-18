import { test, expect, devices } from "@playwright/test";

test.describe("Mobile Touch & Virtual Keyboard Viewport Reachability", () => {
  test("iPhone profile (375x812, touch, keyboard shrink 375x480): submit and sticky CTA stay reachable", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      ...devices["iPhone 13"],
      viewport: { width: 375, height: 812 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();

    // 1. Home page: scroll past hero -> mobile sticky CTA bar becomes visible and tappable
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 950));
    await page.waitForTimeout(350);
    const stickyCta = page.getByRole("link", { name: /Get quotes/i });
    await expect(stickyCta).toBeVisible();
    const ctaBox = await stickyCta.boundingBox();
    expect(ctaBox).not.toBeNull();
    expect(ctaBox!.height).toBeGreaterThanOrEqual(44);
    expect(ctaBox!.y + ctaBox!.height).toBeLessThanOrEqual(812);

    // 2. /request with simulated on-screen keyboard shrink (375x480)
    await page.goto("/request");
    await page.setViewportSize({ width: 375, height: 480 });
    const areaInput = page.getByLabel(/Area or housing society/i);
    await areaInput.tap();
    await areaInput.fill("Central Lahore");

    const nextBtn = page.getByRole("button", { name: /^Next$/i });
    await nextBtn.scrollIntoViewIfNeeded();
    await expect(nextBtn).toBeVisible();
    const nextBox = await nextBtn.boundingBox();
    expect(nextBox!.height).toBeGreaterThanOrEqual(44);
    await nextBtn.tap();

    await expect(
      page.getByRole("heading", { name: /02\. Roof details/i }),
    ).toBeVisible();

    await context.close();
  });

  test("Android profile (375x812, touch, keyboard shrink 375x460): /installers submit stays reachable", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      ...devices["Pixel 5"],
      viewport: { width: 375, height: 812 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();

    await page.goto("/installers");
    await page.setViewportSize({ width: 375, height: 460 });

    const companyInput = page.getByLabel(/Company name/i);
    await companyInput.tap();
    await companyInput.fill("Android Touch Solar");

    const submitBtn = page.getByRole("button", {
      name: /Submit installer application/i,
    });
    await submitBtn.scrollIntoViewIfNeeded();
    await expect(submitBtn).toBeVisible();
    const btnBox = await submitBtn.boundingBox();
    expect(btnBox!.height).toBeGreaterThanOrEqual(44);
    expect(btnBox!.width).toBeLessThanOrEqual(375);

    // Ensure no horizontal scroll even when shrunk
    const noOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(noOverflow).toBe(true);

    await context.close();
  });
});

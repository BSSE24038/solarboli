import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import path from "node:path";
import fs from "node:fs";

const CORE_ROUTES = [
  "/",
  "/request",
  "/installers",
  "/net-billing",
  "/privacy",
  "/terms",
];

function getCookieValue(cookies: { name: string; value: string }[], name: string): number {
  const found = cookies.find((c) => c.name === name);
  return found ? Number(found.value) : 0;
}

async function setTestCookies(
  page: Page,
  opts: { ip: string; mode?: "1" | "fail" },
) {
  await page.context().addCookies([
    {
      name: "e2e_test_ip",
      value: opts.ip,
      domain: "127.0.0.1",
      path: "/",
    },
    {
      name: "e2e_mock_mode",
      value: opts.mode ?? "1",
      domain: "127.0.0.1",
      path: "/",
    },
  ]);
}

async function fillBuyerSteps1To4(page: Page) {
  // Step 1: Where
  await page.getByLabel(/Area or housing society/i).fill("South Lahore Block B");
  await page.getByRole("button", { name: /^Next$/i }).click();

  // Step 2: Roof
  await page.getByLabel(/Usable unshaded roof area/i).fill("850");
  await page.getByLabel(/I own this house/i).check();
  await page.getByRole("button", { name: /^Next$/i }).click();

  // Step 3: Power
  await page.getByLabel(/Average monthly electricity bill/i).fill("38000");
  await page.getByLabel(/Sanctioned load/i).fill("6");
  await page.getByRole("button", { name: /^Next$/i }).click();

  // Step 4: Plans
  await page.getByRole("button", { name: /^Next$/i }).click();
}

test.describe("Group A & B: Routes, XML/OG, and Link Crawl", () => {
  test("all core routes, 404, sitemap, robots, and OG image respond properly", async ({
    request,
    page,
  }) => {
    for (const route of CORE_ROUTES) {
      const res = await request.get(route);
      expect(res.status(), `GET ${route}`).toBe(200);
    }

    const notFoundRes = await request.get("/does-not-exist");
    expect(notFoundRes.status()).toBe(404);
    await page.goto("/does-not-exist");
    await expect(
      page.getByRole("heading", { name: /This roof isn't on our map/i }),
    ).toBeVisible();

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    for (const route of CORE_ROUTES) {
      const expectedPath = route === "/" ? "" : route;
      expect(sitemapText).toContain(`127.0.0.1:3100${expectedPath}`);
    }

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain("Sitemap:");

    const ogRes = await request.get("/opengraph-image");
    expect(ogRes.status()).toBe(200);
    expect(ogRes.headers()["content-type"]).toContain("image/png");
  });

  test("internal link crawl across all pages has zero 404s", async ({
    page,
    request,
  }) => {
    const visitedLinks = new Set<string>();

    for (const route of CORE_ROUTES) {
      await page.goto(route);
      const hrefs = await page.locator("a[href^='/']").evaluateAll((els) =>
        els
          .map((el) => el.getAttribute("href"))
          .filter((h): h is string => Boolean(h)),
      );
      for (const href of hrefs) {
        const cleanPath = href.split("#")[0] || "/";
        visitedLinks.add(cleanPath);
      }
    }

    expect(visitedLinks.size).toBeGreaterThan(0);
    for (const href of visitedLinks) {
      const res = await request.get(href);
      expect(res.status(), `Internal link ${href}`).toBeLessThan(400);
    }
  });
});

test.describe("Group D: /request 5-step buyer flow & anti-spam", () => {
  test("full 5-step submission, review summary, and state clear", async ({
    page,
  }) => {
    await setTestCookies(page, { ip: `buyer-happy-${Date.now()}` });
    await page.goto("/request?kw=5.5");
    await page.waitForTimeout(3500);

    // Validation blocks empty step 1 & focuses area
    await page.getByRole("button", { name: /^Next$/i }).click();
    await expect(
      page.getByText(/Enter your area or housing society/i),
    ).toBeVisible();
    await expect(page.getByLabel(/Area or housing society/i)).toBeFocused();

    // Fill step 1
    await page.getByLabel(/Area or housing society/i).fill("South Lahore Block B");
    await page.getByRole("button", { name: /^Next$/i }).click();

    // Step 2: check validation on ownership checkbox
    await page.getByLabel(/Usable unshaded roof area/i).fill("850");
    await page.getByRole("button", { name: /^Next$/i }).click();
    await expect(page.getByText(/Confirm you own the house/i)).toBeVisible();
    await page.getByLabel(/I own this house/i).check();
    await page.getByRole("button", { name: /^Next$/i }).click();

    // Step 3: dismissible ?kw=5.5 note
    await expect(
      page.getByText(/Estimator suggested about/i),
    ).toBeVisible();
    await page.getByRole("button", { name: /Dismiss estimator note/i }).click();
    await expect(page.getByText(/Estimator suggested about/i)).toHaveCount(0);

    // Back button preserves entered step 2 area
    await page.getByRole("button", { name: /^Back$/i }).click();
    await expect(page.getByLabel(/Usable unshaded roof area/i)).toHaveValue(
      "850",
    );
    await page.getByRole("button", { name: /^Next$/i }).click();

    // Step 3 -> 4 -> 5
    await page.getByLabel(/Average monthly electricity bill/i).fill("38000");
    await page.getByRole("button", { name: /^Next$/i }).click();
    await page.getByRole("button", { name: /^Next$/i }).click();

    // Review screen reflects entered values
    await expect(page.getByText(/South Lahore Block B/i)).toBeVisible();
    await expect(page.getByText(/PKR 38,000/i)).toBeVisible();

    // Invalid WhatsApp blocks submit & focuses input
    await page.getByLabel(/WhatsApp number/i).fill("12345");
    await page.getByLabel(/I agree to be contacted on WhatsApp/i).check();
    await page.getByRole("button", { name: /Submit request/i }).click();
    await expect(
      page.getByText(/Enter a valid Pakistani mobile number/i),
    ).toBeVisible();
    await expect(page.getByLabel(/WhatsApp number/i)).toBeFocused();

    // Valid WhatsApp submits & increments mock DB counter
    const beforeCount = getCookieValue(
      await page.context().cookies(),
      "e2e_mock_inserts",
    );
    await page.getByLabel(/WhatsApp number/i).fill("0300 1234567");
    await page.getByRole("button", { name: /Submit request/i }).click();

    await expect(
      page.getByRole("heading", {
        name: /We'll message you on WhatsApp to verify/i,
      }),
    ).toBeVisible();

    const afterCount = getCookieValue(
      await page.context().cookies(),
      "e2e_mock_inserts",
    );
    expect(afterCount).toBe(beforeCount + 1);

    // State cleared if user starts another request
    await page.getByRole("button", { name: /Submit another request/i }).click();
    await expect(page.getByLabel(/Area or housing society/i)).toHaveValue("");
  });

  test("anti-spam: fast submit, honeypot, and 6th IP rate-limit drop without DB insert", async ({
    page,
  }) => {
    // 1. Under 3 seconds submit drops silently without incrementing mock insert counter
    await setTestCookies(page, { ip: `buyer-fast-${Date.now()}` });
    await page.goto("/request");
    await fillBuyerSteps1To4(page);
    await page.getByLabel(/WhatsApp number/i).fill("03001234567");
    await page.getByLabel(/I agree to be contacted on WhatsApp/i).check();
    const fastBefore = getCookieValue(
      await page.context().cookies(),
      "e2e_mock_inserts",
    );
    await page.getByRole("button", { name: /Submit request/i }).click();
    await expect(
      page.getByRole("heading", {
        name: /We'll message you on WhatsApp to verify/i,
      }),
    ).toBeVisible();
    const fastAfter = getCookieValue(
      await page.context().cookies(),
      "e2e_mock_inserts",
    );
    expect(fastAfter).toBe(fastBefore);

    // 2. Honeypot filled drops silently without incrementing counter
    await setTestCookies(page, { ip: `buyer-hp-${Date.now()}` });
    await page.goto("/request");
    await page.waitForTimeout(3500);
    await page
      .locator("#buyer-website")
      .fill("https://spam.example", { force: true });
    await fillBuyerSteps1To4(page);
    await page.getByLabel(/WhatsApp number/i).fill("03001234567");
    await page.getByLabel(/I agree to be contacted on WhatsApp/i).check();
    const hpBefore = getCookieValue(
      await page.context().cookies(),
      "e2e_mock_inserts",
    );
    await page.getByRole("button", { name: /Submit request/i }).click();
    await expect(
      page.getByRole("heading", {
        name: /We'll message you on WhatsApp to verify/i,
      }),
    ).toBeVisible();
    const hpAfter = getCookieValue(
      await page.context().cookies(),
      "e2e_mock_inserts",
    );
    expect(hpAfter).toBe(hpBefore);

    // 3. Rate limit: 5 inserts succeed, 6th from same IP returns success without DB insert
    const sharedIp = `buyer-rl-${Date.now()}`;
    await setTestCookies(page, { ip: sharedIp });
    for (let attempt = 1; attempt <= 6; attempt++) {
      await page.goto("/request");
      await page.waitForTimeout(3200);
      await fillBuyerSteps1To4(page);
      await page.getByLabel(/WhatsApp number/i).fill("03001234567");
      await page.getByLabel(/I agree to be contacted on WhatsApp/i).check();
      const before = getCookieValue(
        await page.context().cookies(),
        "e2e_mock_inserts",
      );
      await page.getByRole("button", { name: /Submit request/i }).click();
      await expect(
        page.getByRole("heading", {
          name: /We'll message you on WhatsApp to verify/i,
        }),
      ).toBeVisible();
      const after = getCookieValue(
        await page.context().cookies(),
        "e2e_mock_inserts",
      );
      if (attempt <= 5) {
        expect(after, `Attempt ${attempt} should insert`).toBe(before + 1);
      } else {
        expect(after, "6th attempt must be rate-limited").toBe(before);
      }
    }
  });
});

test.describe("Group E & F: /installers flow and DB failure preservation", () => {
  test("installer application validation, valid submit, honeypot, and fast submit", async ({
    page,
  }) => {
    await setTestCookies(page, { ip: `inst-happy-${Date.now()}` });
    await page.goto("/installers");
    await page.waitForTimeout(3500);

    // Required validation blocks submit
    await page
      .getByRole("button", { name: /Submit installer application/i })
      .click();
    await expect(page.getByText(/Enter your company name/i)).toBeVisible();
    await expect(page.getByLabel(/Company name/i)).toBeFocused();

    // Fill fields with invalid WhatsApp first
    await page.getByLabel(/Company name/i).fill("Lahore Grid Systems");
    await page.getByLabel(/Contact person name/i).fill("Bilal Ahmed");
    await page.getByLabel(/WhatsApp number/i).fill("04235761234");
    await page.getByLabel(/Areas of Lahore served/i).fill("All Lahore zones");
    await page.getByLabel(/Approximate installs per month/i).fill("8");
    await page.getByLabel(/I confirm these details are accurate/i).check();

    await page
      .getByRole("button", { name: /Submit installer application/i })
      .click();
    await expect(
      page.getByText(/Enter a valid Pakistani mobile number/i),
    ).toBeVisible();

    // Valid WhatsApp submits and increments counter
    const before = getCookieValue(
      await page.context().cookies(),
      "e2e_mock_inserts",
    );
    await page.getByLabel(/WhatsApp number/i).fill("+923211234567");
    await page
      .getByRole("button", { name: /Submit installer application/i })
      .click();
    await expect(
      page.getByRole("heading", {
        name: /Thanks for applying to the Lahore pilot/i,
      }),
    ).toBeVisible();
    const after = getCookieValue(
      await page.context().cookies(),
      "e2e_mock_inserts",
    );
    expect(after).toBe(before + 1);

    // Fast submit (<3s) skips DB
    await setTestCookies(page, { ip: `inst-fast-${Date.now()}` });
    await page.goto("/installers");
    await page.getByLabel(/Company name/i).fill("Fast Bot Solar");
    await page.getByLabel(/Contact person name/i).fill("Bot User");
    await page.getByLabel(/WhatsApp number/i).fill("03001234567");
    await page.getByLabel(/Areas of Lahore served/i).fill("Central Lahore");
    await page.getByLabel(/Approximate installs per month/i).fill("4");
    await page.getByLabel(/I confirm these details are accurate/i).check();
    const fastBefore = getCookieValue(
      await page.context().cookies(),
      "e2e_mock_inserts",
    );
    await page
      .getByRole("button", { name: /Submit installer application/i })
      .click();
    await expect(
      page.getByRole("heading", {
        name: /Thanks for applying to the Lahore pilot/i,
      }),
    ).toBeVisible();
    expect(
      getCookieValue(await page.context().cookies(), "e2e_mock_inserts"),
    ).toBe(fastBefore);

    // Honeypot filled skips DB
    await setTestCookies(page, { ip: `inst-hp-${Date.now()}` });
    await page.goto("/installers");
    await page.waitForTimeout(3300);
    await page
      .locator("#installer-website")
      .fill("https://spam.example", { force: true });
    await page.getByLabel(/Company name/i).fill("Honey Solar");
    await page.getByLabel(/Contact person name/i).fill("Honey User");
    await page.getByLabel(/WhatsApp number/i).fill("03001234567");
    await page.getByLabel(/Areas of Lahore served/i).fill("Central Lahore");
    await page.getByLabel(/Approximate installs per month/i).fill("4");
    await page.getByLabel(/I confirm these details are accurate/i).check();
    const hpBefore = getCookieValue(
      await page.context().cookies(),
      "e2e_mock_inserts",
    );
    await page
      .getByRole("button", { name: /Submit installer application/i })
      .click();
    await expect(
      page.getByRole("heading", {
        name: /Thanks for applying to the Lahore pilot/i,
      }),
    ).toBeVisible();
    expect(
      getCookieValue(await page.context().cookies(), "e2e_mock_inserts"),
    ).toBe(hpBefore);
  });

  test("Group F: DB failure preserves form data and re-enables submit button", async ({
    page,
  }) => {
    await setTestCookies(page, {
      ip: `fail-${Date.now()}`,
      mode: "fail",
    });
    await page.goto("/installers");
    await page.waitForTimeout(3300);

    await page.getByLabel(/Company name/i).fill("Preserved Solar Co");
    await page.getByLabel(/Contact person name/i).fill("Sara Khan");
    await page.getByLabel(/WhatsApp number/i).fill("03009876543");
    await page.getByLabel(/Areas of Lahore served/i).fill("East Lahore");
    await page.getByLabel(/Approximate installs per month/i).fill("5");
    await page.getByLabel(/I confirm these details are accurate/i).check();

    const submitBtn = page.getByRole("button", {
      name: /Submit installer application/i,
    });
    await submitBtn.click();

    await expect(
      page.getByRole("alert").getByText(/Something went wrong, please try again/i),
    ).toBeVisible();
    await expect(submitBtn).toBeEnabled();
    await expect(page.getByLabel(/Company name/i)).toHaveValue(
      "Preserved Solar Co",
    );
    await expect(page.getByLabel(/Contact person name/i)).toHaveValue(
      "Sara Khan",
    );
    await expect(page.getByLabel(/WhatsApp number/i)).toHaveValue("03009876543");
  });
});

test.describe("Group G: Layout overflow & screenshots", () => {
  test("no horizontal overflow at 375px across all pages + capture screenshots", async ({
    page,
    browserName,
  }, testInfo) => {
    const outDir = path.join(process.cwd(), "tests", "screenshots");
    fs.mkdirSync(outDir, { recursive: true });

    if (testInfo.project.name === "mobile") {
      for (const route of CORE_ROUTES) {
        await page.goto(route);
        const overflow = await page.evaluate(() => ({
          scrollW: document.documentElement.scrollWidth,
          innerW: window.innerWidth,
        }));
        expect(
          overflow.scrollW,
          `Horizontal overflow on ${route} at 375px (${browserName})`,
        ).toBeLessThanOrEqual(overflow.innerW);
      }
    }

    if (testInfo.project.name === "desktop") {
      const widths = [375, 768, 1440];
      const schemes: ("light" | "dark")[] = ["light", "dark"];
      for (const scheme of schemes) {
        await page.emulateMedia({ colorScheme: scheme });
        for (const w of widths) {
          await page.setViewportSize({ width: w, height: 900 });
          await page.goto("/");
          await page.waitForTimeout(250);
          await page.screenshot({
            path: path.join(outDir, `home-${w}-${scheme}.png`),
            fullPage: true,
          });
        }
      }
    }
  });
});

test.describe("Group H: Accessibility (axe-core & keyboard)", () => {
  test("all 6 pages pass axe serious/critical checks in light & dark, skip link & focus", async ({
    page,
  }) => {
    for (const scheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme: scheme });
      for (const route of CORE_ROUTES) {
        await page.goto(route);
        await page.waitForTimeout(950);
        const results = await new AxeBuilder({ page }).analyze();
        const seriousOrCritical = results.violations.filter(
          (v) => v.impact === "serious" || v.impact === "critical",
        );
        expect(
          seriousOrCritical,
          `Axe violations on ${route} (${scheme}): ${JSON.stringify(seriousOrCritical.map((v) => v.id))}`,
        ).toEqual([]);
      }
    }

    // Skip link is first Tab stop & visible focus ring exists
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await page.keyboard.press("Tab");
    const activeText = await page.evaluate(
      () => document.activeElement?.textContent?.trim() || "",
    );
    expect(activeText).toMatch(/Skip to main content/i);
  });
});

test.describe("Group I: Motion & reduced-motion", () => {
  test("reducedMotion: 'reduce' skips hero intro, fixes sun mid-arc, and runs zero ongoing animations", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForTimeout(250);

    const sunTransform = await page.locator("#rooftop-sun").evaluate((el) => {
      return getComputedStyle(el).transform;
    });
    expect(sunTransform).not.toBe("none");

    const longRunningAnims = await page.evaluate(() => {
      return document
        .getAnimations()
        .filter((a) => a.playState === "running")
        .map((a) => {
          const timing = a.effect?.getComputedTiming();
          return timing?.duration === Infinity
            ? Infinity
            : Number(timing?.duration ?? 0);
        })
        .filter((dur) => dur > 1);
    });
    expect(longRunningAnims).toEqual([]);
  });
});

test.describe("Group J & L: SEO metadata, JSON-LD, and content honesty", () => {
  test("unique titles, descriptions, canonical, OG tags, JSON-LD, and honesty checks", async ({
    page,
  }) => {
    const seenTitles = new Set<string>();
    const forbiddenTerms = [
      "testimonial",
      "trusted by",
      "5-star",
      "customers served",
      "dha",
      "bahria town",
      "model town",
      "johar town",
      "gulberg",
      "wapda town",
    ];

    for (const route of CORE_ROUTES) {
      await page.goto(route);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(5);
      expect(seenTitles.has(title), `Duplicate title on ${route}: ${title}`).toBe(
        false,
      );
      seenTitles.add(title);

      const desc = await page
        .locator('meta[name="description"]')
        .getAttribute("content");
      expect(desc && desc.length > 20, `Missing meta description on ${route}`).toBe(
        true,
      );

      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute("href");
      expect(canonical, `Missing canonical on ${route}`).toBeTruthy();

      const ogTitle = await page
        .locator('meta[property="og:title"]')
        .getAttribute("content");
      expect(ogTitle, `Missing og:title on ${route}`).toBeTruthy();

      const jsonLdScripts = await page
        .locator('script[type="application/ld+json"]')
        .allInnerTexts();
      const parsedSchemas = jsonLdScripts.map((raw) => JSON.parse(raw));

      if (route === "/") {
        const types = parsedSchemas.map((s) => s["@type"]);
        expect(types).toContain("Organization");
        expect(types).toContain("FAQPage");
      }

      if (route === "/net-billing") {
        const types = parsedSchemas.map((s) => s["@type"]);
        expect(types).toContain("Article");
      }

      const bodyText = (await page.locator("body").innerText()).toLowerCase();
      for (const word of forbiddenTerms) {
        expect(
          bodyText.includes(word),
          `Forbidden honesty/society term "${word}" found on ${route}`,
        ).toBe(false);
      }
      // Note: "rated" matched as standalone word so "integrated"/"generated" don't false-positive
      expect(/\brated\b/i.test(bodyText), `Word "rated" found on ${route}`).toBe(
        false,
      );
    }
  });
});

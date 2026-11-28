import { test, expect } from "@playwright/test";

test("dark mode toggles and persists after reload", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Toggle theme").click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("demo guide opens, steps forward and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Open demo guide").click();
  for (let i = 0; i < 3; i++) {
    const next = page.getByRole("button", { name: /Next/i });
    if (await next.count()) await next.first().click();
  }
  await page.getByLabel("Close demo guide").click();
});

test("main navigation links work", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop navigation only");
  await page.goto("/");
  const links: [string, RegExp][] = [
    ["Browse Hostels", /\/hostels/], ["How It Works", /how-it-works/], ["Why Hostilify", /why-hostilify/],
    ["For Owners", /\/owners/], ["Business Model", /business-model/],
  ];
  for (const [name, url] of links) {
    await page.locator('nav[aria-label="Main"]').getByRole("link", { name }).click();
    await expect(page).toHaveURL(url);
  }
});

test("mobile drawer opens without horizontal scroll", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  await page.locator("header button").last().click();
  await page.waitForTimeout(600);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("every footer link resolves (no 404)", async ({ page, request }) => {
  await page.goto("/");
  const hrefs = await page.locator('footer a[href^="/"]').evaluateAll((els) => [...new Set(els.map((e) => (e.getAttribute("href") ?? "").split("#")[0]))]);
  for (const h of hrefs) {
    const r = await request.get(h);
    expect(r.status(), h).toBeLessThan(400);
  }
});

test("typing animation actually types (business model mission)", async ({ page }) => {
  await page.goto("/business-model");
  await page.waitForTimeout(4000);
  await expect(page.locator("main")).toContainText(/safe, affordable and transparent/);
});

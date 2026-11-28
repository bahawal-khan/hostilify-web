import { test, expect, type Page } from "@playwright/test";

const uniqueCards = (page: Page) =>
  page.locator('main a[href^="/hostels/"]').evaluateAll((els) => new Set(els.map((e) => e.getAttribute("href"))).size);

test("home search goes to the hostel list", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search" }).first().click();
  await expect(page).toHaveURL(/\/hostels/);
});

test("list shows 12 hostels and the Girls filter shows 5", async ({ page, isMobile }) => {
  test.skip(isMobile, "filters live in a bottom sheet on mobile");
  await page.goto("/hostels");
  await page.waitForTimeout(1200);
  expect(await uniqueCards(page)).toBe(12);
  await page.getByRole("button", { name: "Girls", exact: true }).click();
  await page.waitForTimeout(600);
  expect(await uniqueCards(page)).toBe(5);
});

test("search box filters by name", async ({ page }) => {
  await page.goto("/hostels");
  await page.getByPlaceholder(/Search by hostel/).fill("Clifton");
  await page.waitForTimeout(600);
  expect(await uniqueCards(page)).toBe(1);
});

test("map view toggles", async ({ page }) => {
  await page.goto("/hostels");
  await page.getByRole("button", { name: "Map" }).click();
  await page.waitForTimeout(600);
  expect(await page.locator("svg").count()).toBeGreaterThan(5);
});

test("compare two hostels and open the compare page", async ({ page }) => {
  await page.goto("/hostels");
  await page.waitForTimeout(1000);
  const btns = page.getByRole("button", { name: /^Compare$/ });
  await btns.nth(0).click();
  await btns.nth(1).click();
  await page.getByRole("link", { name: /Compare/i }).last().click();
  await expect(page).toHaveURL(/\/compare/);
  await expect(page.locator("main")).toContainText("Rs");
});

test("hostel detail gallery tab changes the photo", async ({ page }) => {
  await page.goto("/hostels/crescent-house-girls-dha");
  const hero = page.locator("main img").first();
  const before = await hero.getAttribute("src");
  await page.getByRole("button", { name: /Mess/ }).first().click();
  await page.waitForTimeout(600);
  expect(await page.locator("main img").first().getAttribute("src")).not.toBe(before);
  await page.getByRole("button", { name: "9 mo" }).click();
  await page.locator('a[href^="/book/crescent-house-girls-dha"]').first().click();
  await expect(page).toHaveURL(/\/book\//);
});

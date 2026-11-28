import { test, expect } from "@playwright/test";

const HOSTELS = [
  "green-nest-boys-raiwind-road", "scholars-inn-girls-johar-town", "metro-stay-boys-gulberg", "crescent-house-girls-dha",
  "margalla-stay-boys-h12", "blue-pine-girls-g11", "capital-co-living-h10", "f-sector-scholars-house-f10",
  "sea-breeze-boys-gulshan", "clifton-heights-girls", "scholars-residency-jauhar", "campus-lane-boys-university-road",
];
const ROUTES = [
  "/", "/hostels", ...HOSTELS.map((s) => `/hostels/${s}`), `/book/${HOSTELS[0]}`, "/auth", "/dashboard", "/owner", "/admin",
  "/owners", "/owners/list", "/business-model", "/how-it-works", "/why-hostilify", "/compare",
];

for (const route of ROUTES) {
  test(`smoke: ${route} loads clean`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

    const res = await page.goto(route, { waitUntil: "networkidle" });
    expect(res?.status()).toBe(200);

    // scroll through so lazy images / reveal animations load
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(400);

    expect(errors, "console / page errors").toEqual([]);
    const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
    expect(broken, "broken images").toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "horizontal overflow (px)").toBeLessThanOrEqual(0);
    await expect(page.locator("header")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
  });
}

test("unknown route shows the 404 page", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.locator("footer")).toBeVisible();
});

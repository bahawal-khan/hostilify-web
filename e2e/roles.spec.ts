import { test, expect } from "@playwright/test";

test("owner dashboard opens from the demo gate", async ({ page }) => {
  await page.goto("/owner");
  await page.getByRole("button", { name: /Continue as demo owner/ }).click();
  await expect(page.locator("main")).toContainText("Rs");
});

test("admin can approve a verification request", async ({ page }) => {
  await page.goto("/admin");
  await page.getByRole("button", { name: /Continue as demo admin/ }).click();
  await page.getByRole("button", { name: "Approve" }).first().click();
  await expect(page.locator("main")).toContainText(/Approved|approved/);
});

test("owner can list a hostel through all 5 steps", async ({ page }) => {
  await page.goto("/owners/list");
  const autofill = async () => {
    const a = page.getByRole("button", { name: /Autofill/i });
    if (await a.count()) await a.first().click();
  };
  await autofill();
  for (let i = 0; i < 4; i++) {
    await page.getByRole("button", { name: /^Continue/ }).click();
    await page.waitForTimeout(400);
    await autofill();
  }
  await page.getByRole("button", { name: "Submit for verification" }).click();
  await expect(page.locator("main")).toContainText(/owner dashboard/i, { timeout: 10_000 });
});

test("register form validates empty input", async ({ page }) => {
  await page.goto("/auth");
  await page.getByRole("button", { name: /Create account|Register|Sign up/i }).last().click();
  await expect(page.locator("main")).toContainText(/valid|required|least|enter|select/i);
});

test("demo login lands on the student dashboard", async ({ page }) => {
  await page.goto("/auth?mode=login");
  await page.getByRole("button", { name: /Log in/i }).last().click();
  await expect(page).toHaveURL(/dashboard/);
});

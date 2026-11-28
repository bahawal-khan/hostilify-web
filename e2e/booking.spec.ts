import { test, expect } from "@playwright/test";

const METHODS = ["NayaPay", "JazzCash", "Easypaisa", "Debit / Credit card", "Bank transfer", "Pay at check-in"];

for (const method of METHODS) {
  test(`full booking with ${method}`, async ({ page }) => {
    await page.goto("/book/margalla-stay-boys-h12");
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    // 1. register
    await page.getByRole("button", { name: "Autofill demo" }).click();
    await page.getByRole("button", { name: /Create account/ }).click();
    // 2. details
    await page.getByRole("button", { name: "Autofill demo" }).click();
    await page.getByRole("button", { name: /Continue to payment/ }).click();
    // 3. payment
    await page.getByText(method).first().click();
    for (const demo of ["Use demo number", "Use demo test card"]) {
      const b = page.getByRole("button", { name: demo });
      if (await b.count()) await b.click();
    }
    await page.getByRole("button", { name: /Pay Rs/ }).click();
    // 4. confirmed
    await expect(page.locator("main")).toContainText(/HSL-\d+/, { timeout: 20_000 });
  });
}

test("payment is blocked until the wallet number is entered", async ({ page }) => {
  await page.goto("/book/margalla-stay-boys-h12");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByRole("button", { name: "Autofill demo" }).click();
  await page.getByRole("button", { name: /Create account/ }).click();
  await page.getByRole("button", { name: "Autofill demo" }).click();
  await page.getByRole("button", { name: /Continue to payment/ }).click();
  await page.getByRole("button", { name: /Pay Rs/ }).click();
  await expect(page.locator("main")).toContainText(/11 digits/);
});

test("student dashboard shows the booking and can advance it", async ({ page }) => {
  await page.goto("/dashboard");
  await page.getByRole("button", { name: /Continue as demo student/ }).click();
  await expect(page.locator("main")).toContainText(/HSL-/);
  await page.getByRole("button", { name: /Simulate/ }).click();
  await page.getByRole("button", { name: /When can I move in/ }).click();
  await page.waitForTimeout(3000);
  await expect(page.locator("main")).toContainText(/move/i);
});

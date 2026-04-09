import { expect, test } from "@playwright/test";

test("hero CTA reaches the system section", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Hero").getByRole("link", { name: /see the partner system/i }).click();

  await expect(page.locator("section#machine")).toBeVisible();
  await expect(page.getByRole("heading", { name: /sharper sends happen because the mechanism is sharper/i })).toBeVisible();
});
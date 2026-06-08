import { expect, test } from "@playwright/test";

test("fresh judge reaches recall warrant proof path", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Verify 1 recall notice")).toBeVisible();
  await page.getByRole("link", { name: /open recall workbench/i }).click();
  await expect(page.getByText("Recall notice")).toBeVisible();
  await page.goto("/workbench/CASE-RWP-2406/review");
  await expect(page.getByText("Inline lot edit")).toBeVisible();
  await page.goto("/hold/HOLD-2406-118");
  await expect(page.getByText("HOLD-2406-118")).toBeVisible();
});

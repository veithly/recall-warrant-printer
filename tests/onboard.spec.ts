import { expect, test } from "@playwright/test";

const appUrl = process.env.DEPLOYED_URL ?? process.env.DEMO_URL ?? "https://recall-warrant-printer.veithly.workers.dev";

test("fresh judge reaches recall warrant proof path", async ({ page }) => {
  await page.goto(appUrl);
  await expect(page.getByText("Verify 1 recall notice")).toBeVisible();
  await page.getByRole("link", { name: /open recall workbench/i }).click();
  await expect(page.getByText("Recall notice")).toBeVisible();
  await page.getByRole("link", { name: /inspect elastic evidence/i }).click();
  await expect(page.getByRole("heading", { name: /Elastic packet EP-4A91-ELASTIC/i })).toBeVisible();
  await page.getByRole("link", { name: /review candidate lot/i }).click();
  await expect(page.getByText("Inline lot edit")).toBeVisible();
  await page.getByRole("link", { name: /open signed proof packet/i }).click();
  await expect(page.getByText("HOLD-2406-118")).toBeVisible();
  await page.getByRole("link", { name: /open mobile proof/i }).click();
  await expect(page.getByText("Mobile proof")).toBeVisible();
});

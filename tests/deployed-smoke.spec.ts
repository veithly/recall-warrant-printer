import { expect, test } from "@playwright/test";

const deployedUrl = process.env.DEPLOYED_URL ?? "https://recall-warrant-printer.veithly.workers.dev";

test.describe("deployed recall warrant smoke", () => {
  test("desktop judge can reach the hold proof path", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto(deployedUrl, { waitUntil: "networkidle" });
    await expect(page.getByText("Verify 1 recall notice")).toBeVisible();
    await page.getByRole("link", { name: /open recall workbench/i }).click();
    await expect(page).toHaveURL(/\/workbench/);
    await expect(page.getByText("Recall notice", { exact: true })).toBeVisible();

    await page.goto(`${deployedUrl}/workbench/CASE-RWP-2406/review`, { waitUntil: "networkidle" });
    await expect(page.getByText("Inline lot edit")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Warrant ready" })).toBeVisible();

    await page.goto(`${deployedUrl}/hold/HOLD-2406-118`, { waitUntil: "networkidle" });
    await expect(page.locator("body")).toContainText("HOLD-2406-118");
    await expect(page.locator("body")).toContainText("qh_9f72c1a8");
    expect(errors).toEqual([]);
  });

  test("mobile proof route opens from the public URL", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${deployedUrl}/m/HOLD-2406-118`, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { name: "HOLD-2406-118" })).toBeVisible();
    await expect(page.getByText("LIVE", { exact: true })).toBeVisible();
    await expect(page.locator("body")).toContainText("EP-4A91-ELASTIC");
  });
});

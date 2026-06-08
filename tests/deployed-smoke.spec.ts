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

    await page.getByRole("link", { name: /inspect elastic evidence/i }).click();
    await expect(page).toHaveURL(/\/workbench\/CASE-RWP-2406\/evidence/);
    await expect(page.getByRole("heading", { name: /Elastic packet EP-4A91-ELASTIC/i })).toBeVisible();

    await page.getByRole("link", { name: /review candidate lot/i }).click();
    await expect(page).toHaveURL(/\/workbench\/CASE-RWP-2406\/review/);
    await expect(page.getByText("Inline lot edit")).toBeVisible();
    await page.getByRole("button", { name: /revalidate lot/i }).click();
    await expect(page.getByText("Ready", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Warrant ready" })).toBeVisible();

    await page.getByRole("link", { name: /open signed proof packet/i }).click();
    await expect(page).toHaveURL(/\/hold\/HOLD-2406-118/);
    await expect(page.locator("body")).toContainText("HOLD-2406-118");
    await expect(page.locator("body")).toContainText("qh_9f72c1a8");

    await page.getByRole("link", { name: /open mobile proof/i }).click();
    await expect(page).toHaveURL(/\/m\/HOLD-2406-118/);
    await expect(page.getByText("Mobile proof", { exact: true })).toBeVisible();

    await page.getByRole("link", { name: /open proof checklist/i }).click();
    await expect(page).toHaveURL(/\/tests\/proof/);
    await expect(page.locator("body")).toContainText("Load a recall case");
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

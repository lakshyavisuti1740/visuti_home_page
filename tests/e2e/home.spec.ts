import { expect, test } from "@playwright/test";

test.describe("Visuti Career hero & foundation", () => {
  test("renders rounded navbar, hero heading, and mobile app mockup", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Visuti Career/i);
    await expect(
      page.getByRole("heading", { name: /Smart Guidance for Your Medical Journey/i }),
    ).toBeVisible();
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();
  });

  test("switches mobile preview screen when clicking a feature card", async ({ page }) => {
    await page.goto("/");

    const choiceCard = page.getByRole("button", { name: /Choice Maker AI Choice Filling/i });
    await choiceCard.click();
    await expect(page.getByText(/Optimized Preference Order/i)).toBeVisible();
  });

  test("health API returns ok payload", async ({ request }) => {
    const response = await request.get("/api/health");
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data.status).toBe("ok");
  });

  test("opens schema validation dialog and shows errors on empty submit", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /Test Form/i }).click();
    await expect(page.getByRole("dialog")).toBeVisible();

    await page.getByRole("button", { name: /Validate Payload/i }).click();
    await expect(page.getByText(/Name must be at least 2 characters/i)).toBeVisible();
    await expect(page.getByText(/Please enter a valid email address/i)).toBeVisible();
  });
});

import { test, expect } from "@playwright/test";

test.describe("NEXORA AI smoke & responsive checks", () => {
  test("public marketing routes render without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    const routes = [
      "/",
      "/platform",
      "/agents",
      "/agents/customer-support-agent",
      "/solutions",
      "/solutions/saas",
      "/pricing",
      "/resources",
      "/contact",
      "/privacy",
      "/terms",
      "/login",
    ];

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), `Route ${route} should return 200`).toBeLessThan(400);
      await expect(page.locator("body")).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test("pricing toggle switches between monthly and yearly concept prices", async ({ page }) => {
    await page.goto("/pricing");
    await expect(page.getByText("$49")).toBeVisible();
    await page.getByRole("button", { name: /Yearly/i }).click();
    await expect(page.getByText("$39")).toBeVisible();
  });

  test("homepage has no horizontal overflow on 390px mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflow).toBe(false);
  });

  test("protected /app redirects unauthenticated visitors to /login", async ({ page }) => {
    await page.goto("/app");
    await expect(page).toHaveURL(/\/login/);
  });
});

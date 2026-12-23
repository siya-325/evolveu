import { expect, test } from "@playwright/test";

const preliminaryRoutes = [
  { path: "/", heading: "EVOLVEU" },
  { path: "/about/", heading: "About Us" },
  { path: "/areas-of-care/", heading: "Areas of Care" },
  { path: "/who-we-support/", heading: "Who We Support" },
  { path: "/our-approach/", heading: "Our Approach" },
  { path: "/programmes/", heading: "Programmes" },
  { path: "/our-experts/", heading: "Our Experts" },
  { path: "/contact/", heading: "Contact" },
  { path: "/privacy-policy/", heading: "Privacy Policy" },
] as const;

test.describe("Static export smoke tests", () => {
  test("loads homepage without console or page errors", async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (message) => {
      if (message.type() === "error") {
        consoleErrors.push(message.text());
      }
    });
    page.on("pageerror", (error) => {
      pageErrors.push(error.message);
    });

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "en-IN");
    await expect(
      page.getByRole("heading", { level: 1, name: "EVOLVEU" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Skip to main content" }),
    ).toHaveAttribute("href", "#main-content");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  for (const route of preliminaryRoutes) {
    test(`serves route ${route.path}`, async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      await expect(
        page.getByRole("heading", { level: 1, name: route.heading }),
      ).toBeVisible();
    });
  }

  test("navigates via header and footer links", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("navigation", { name: "Primary navigation" })
      .getByRole("link", { name: "About" })
      .click();
    await expect(page).toHaveURL(/\/about\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "About Us" }),
    ).toBeVisible();

    await page
      .getByRole("navigation", { name: "Footer navigation" })
      .getByRole("link", { name: "Privacy Policy" })
      .click();
    await expect(page).toHaveURL(/\/privacy-policy\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Privacy Policy" }),
    ).toBeVisible();
  });
});

import { expect, test } from "@playwright/test";

const viewports = [
  { width: 320, height: 640, expectedGutter: 20 },
  { width: 375, height: 812, expectedGutter: 20 },
  { width: 390, height: 844, expectedGutter: 20 },
  { width: 640, height: 900, expectedGutter: 24 },
  { width: 768, height: 1024, expectedGutter: 32 },
  { width: 1024, height: 768, expectedGutter: 48 },
  { width: 1280, height: 800, expectedGutter: 48 },
  { width: 1440, height: 900, expectedGutter: 48 },
  { width: 1536, height: 960, expectedGutter: 64 },
  { width: 1920, height: 1080, expectedGutter: 64 },
  { width: 2560, height: 1440, expectedGutter: 64 },
] as const;

test.describe("Design system foundation", () => {
  test("loads local Belleza and Outfit fonts with zero external font requests", async ({
    page,
  }) => {
    const externalFontRequests: string[] = [];

    page.on("request", (request) => {
      const url = request.url();
      if (
        url.includes("fonts.googleapis.com") ||
        url.includes("fonts.gstatic.com")
      ) {
        externalFontRequests.push(url);
      }
    });

    await page.goto("/");
    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    const loadedFonts = await page.evaluate(() =>
      Array.from(document.fonts)
        .filter((font) => font.status === "loaded")
        .map((font) => ({
          family: font.family.replace(/['"]/g, ""),
          weight: font.weight,
          style: font.style,
        })),
    );

    expect(externalFontRequests).toEqual([]);
    expect(
      loadedFonts.some((font) => font.family.toLowerCase().includes("belleza")),
    ).toBe(true);
    expect(
      loadedFonts.some((font) => font.family.toLowerCase().includes("outfit")),
    ).toBe(true);

    const headingStyles = await page.evaluate(() => {
      const h1 = document.querySelector("h1");
      if (!h1) return null;
      const styles = getComputedStyle(h1);
      return {
        fontFamily: styles.fontFamily,
        fontWeight: styles.fontWeight,
        fontSynthesis: styles.fontSynthesis,
      };
    });

    expect(headingStyles?.fontFamily.toLowerCase()).toContain("belleza");
    expect(headingStyles?.fontWeight).toBe("400");
    expect(headingStyles?.fontSynthesis).toBe("none");
  });

  test("enforces light mode colour scheme and core tokens", async ({
    page,
  }) => {
    await page.goto("/");

    const tokens = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement);
      return {
        colorScheme: root.colorScheme,
        background: root.getPropertyValue("--background").trim(),
        primary: root.getPropertyValue("--primary").trim(),
        heading: root.getPropertyValue("--text-heading").trim(),
        body: root.getPropertyValue("--text-body").trim(),
        containerStandard: root.getPropertyValue("--container-standard").trim(),
        containerWide: root.getPropertyValue("--container-wide").trim(),
      };
    });

    expect(tokens.colorScheme).toBe("light");
    expect(["#fff", "#ffffff"]).toContain(tokens.background.toLowerCase());
    expect(tokens.primary.toLowerCase()).toBe("#286f77");
    expect(tokens.heading.toLowerCase()).toBe("#193b40");
    expect(tokens.body.toLowerCase()).toBe("#4f5f63");
    expect(tokens.containerStandard).toBe("85rem");
    expect(tokens.containerWide).toBe("100rem");
  });

  test("excludes dev-only design system preview from production static export", async ({
    page,
  }) => {
    const response = await page.goto("/design-system/");
    expect(response?.status()).toBe(404);
  });

  test("shows visible keyboard focus indicator on skip-to-content link", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");

    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();

    const outlineWidth = await skipLink.evaluate((element) =>
      parseFloat(getComputedStyle(element).outlineWidth),
    );
    expect(outlineWidth).toBeGreaterThanOrEqual(2);
  });

  test("respects prefers-reduced-motion", async ({ browser }) => {
    const context = await browser.newContext({
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/");

    const duration = await page.evaluate(() => {
      const link = document.querySelector("a");
      return link ? getComputedStyle(link).transitionDuration : null;
    });

    expect(duration).toBe("1e-05s");
    await context.close();
  });

  for (const viewport of viewports) {
    test(`no horizontal overflow and correct gutters at ${viewport.width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });
      await page.goto("/");

      const metrics = await page.evaluate(() => {
        const container = document.querySelector(
          '[data-slot="container"][data-variant="standard"]',
        );
        const styles = container ? getComputedStyle(container) : null;
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          paddingLeft: styles ? parseFloat(styles.paddingLeft) : null,
          paddingRight: styles ? parseFloat(styles.paddingRight) : null,
          contentWidth:
            container && styles
              ? container.getBoundingClientRect().width -
                parseFloat(styles.paddingLeft) -
                parseFloat(styles.paddingRight)
              : null,
        };
      });

      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth);
      expect(metrics.paddingLeft).toBe(viewport.expectedGutter);
      expect(metrics.paddingRight).toBe(viewport.expectedGutter);

      if (viewport.width >= 1536) {
        expect(metrics.contentWidth).toBeCloseTo(1360, 0);
      }
    });
  }
});

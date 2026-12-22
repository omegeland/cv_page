import { expect, test, type Page } from "@playwright/test";
import { locales } from "@/site.config";

/** Every section must be there, opaque and in place, however motion is set. */
async function expectContentVisible(page: Page) {
  await expect(
    page.getByRole("main").getByRole("heading", { level: 1 }),
  ).toBeVisible();
  const sections = page.locator("main section");
  expect(await sections.count()).toBeGreaterThan(3);
  for (const section of await sections.all()) {
    await expect(section.getByRole("heading").first()).toBeVisible();
    await expect(section).toHaveCSS("opacity", "1");
  }
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
}

for (const locale of locales) {
  test.describe(`${locale} home`, () => {
    test("shows all content under reduced motion, without sideways scroll", async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(`/${locale}`);
      await expectContentVisible(page);

      // A reveal element is never hidden when motion is reduced.
      await page.evaluate(() => {
        document.documentElement.classList.add("js-motion");
        document.body.insertAdjacentHTML(
          "beforeend",
          '<p class="reveal" id="probe">probe</p>',
        );
      });
      await expect(page.locator("#probe")).toHaveCSS("opacity", "1");
      await expect(page.locator("#probe")).toHaveCSS("translate", "none");
    });

    test.describe("without JavaScript", () => {
      test.use({ javaScriptEnabled: false });

      test("shows all content", async ({ page }) => {
        await page.goto(`/${locale}`);
        await expect(page.locator("html")).not.toHaveClass(/js-motion/);
        await expectContentVisible(page);
      });
    });
  });
}

import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { defaultLocale } from "@/site.config";
import { routes } from "./export";

for (const route of routes) {
  for (const theme of ["dark", "light"]) {
    test(`axe ${route} ${theme}`, async ({ page }) => {
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      // The zero-delay meta refresh at / presents the default locale to visitors.
      await expect(page).toHaveURL(route === "/" ? `/${defaultLocale}` : route);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect(page.getByRole("main")).toBeVisible();
      await page.evaluate(() => document.fonts.ready);

      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(
        violations.flatMap(({ id, nodes }) =>
          nodes.map(({ target, failureSummary }) => ({
            id,
            target,
            failureSummary,
          })),
        ),
      ).toEqual([]);
    });
  }
}

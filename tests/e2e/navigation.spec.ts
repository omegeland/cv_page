import { expect, test } from "@playwright/test";
import { defaultLocale, locales, siteConfig } from "@/site.config";
import { routes } from "./export";

test("root redirects to the default locale", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(`/${defaultLocale}`);
  await expect(page.locator("html")).toHaveAttribute("lang", defaultLocale);
});

test("unknown URLs offer a way home in each language", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  for (const locale of locales) {
    await expect(page.locator(`main a[hreflang="${locale}"]`)).toHaveAttribute(
      "href",
      `/${locale}`,
    );
  }
});

for (const locale of locales) {
  const home = `/${locale}`;

  for (const path of routes.filter(
    (path) => path === home || path.startsWith(home + "/"),
  )) {
    test(`switch language on ${path} without changing pages`, async ({
      page,
    }) => {
      const other = locales.find((value) => value !== locale)!;
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await page.locator(`header a[hreflang="${other}"]`).click();
      await expect(page).toHaveURL(`/${other}${path.slice(home.length)}`);
      await expect(page.locator("html")).toHaveAttribute("lang", other);
      await expect(
        page.getByRole("main").getByRole("heading", { level: 1 }),
      ).toBeVisible();
    });
  }

  test(`${home} skip link moves keyboard focus to main`, async ({ page }) => {
    await page.goto(home);
    await page.keyboard.press("Tab");
    const skip = page.locator('a[href="#content"]');
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
  });

  test(`${home} keyboard navigation reaches every section`, async ({
    page,
    viewport,
  }) => {
    await page.goto(home);
    const nav = page.getByRole("navigation");
    const menu = page.locator('button[aria-controls="main-nav"]');
    const mobile = viewport?.width === 375;
    if (mobile) {
      await expect(nav).toBeHidden();
      await menu.press("Enter");
      await expect(menu).toHaveAttribute("aria-expanded", "true");
      await expect(nav).toBeVisible();
      await page.keyboard.press("Tab");
      await expect(nav.getByRole("link").first()).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(nav).toBeHidden();
      await expect(menu).toHaveAttribute("aria-expanded", "false");
      await expect(menu).toBeFocused();
    }

    for (const { id, href } of siteConfig.nav) {
      if (mobile) await menu.press("Space");
      const link = nav.locator(`a[href="${home}${href}"]`);
      await expect(link).toBeVisible();
      await link.press("Enter");
      await expect(page).toHaveURL(home + href);
      const section = page.locator(`section#${id}`);
      await expect(section).toBeFocused();
      await expect(section).toBeInViewport();
      if (mobile) await expect(nav).toBeHidden();
    }
  });

  test(`${home} theme defaults to dark and persists after reload`, async ({
    page,
  }) => {
    await page.goto(home);
    const root = page.locator("html");
    const toggle = page.locator("header button[aria-pressed]");
    await expect(root).toHaveAttribute("data-theme", "dark");
    for (const theme of ["light", "dark"]) {
      await toggle.click();
      await expect(root).toHaveAttribute("data-theme", theme);
      await page.reload();
      await expect(root).toHaveAttribute("data-theme", theme);
      await expect(toggle).toHaveAttribute(
        "aria-pressed",
        String(theme === "light"),
      );
    }
  });

  test(`${home} project card opens its detail page`, async ({ page }) => {
    await page.goto(home);
    const index = home + "/projects";
    await page.locator(`#projects a[href="${index}"]`).click();
    await expect(page).toHaveURL(index);
    const card = page.locator(`main a[href^="${index}/"]`).first();
    const title = await card.getByRole("heading").innerText();
    const href = await card.getAttribute("href");
    await card.click();
    await expect(page).toHaveURL(href!);
    await expect(
      page.getByRole("article").getByRole("heading", { level: 1 }),
    ).toHaveText(title);
  });
}

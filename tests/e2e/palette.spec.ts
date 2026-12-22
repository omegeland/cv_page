import { AxeBuilder } from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** The shortcut exists only after hydration, so press it until the dialog opens. */
async function openPalette(page: Page) {
  for (let attempt = 0; attempt < 40; attempt++) {
    await page.keyboard.press("Control+k");
    if ((await page.locator("dialog[open]").count()) > 0) return;
    await page.waitForTimeout(250);
  }
  throw new Error("The command palette never opened");
}

test("search, move across groups and open a project with the keyboard", async ({
  page,
}) => {
  await page.goto("/en");
  await openPalette(page);
  const dialog = page.getByRole("dialog", { name: "Command palette" });
  const input = dialog.getByRole("combobox");
  await expect(input).toBeFocused();
  await expect(dialog).toHaveCSS("animation-name", "none");
  await input.fill("project");
  const options = dialog.getByRole("option");
  await expect(options.first()).toHaveAccessibleName("Projects");
  await input.press("ArrowDown");
  const project = options.nth(1);
  await expect(project).toHaveAttribute("aria-selected", "true");
  await expect(input).toHaveAttribute(
    "aria-activedescendant",
    (await project.getAttribute("id"))!,
  );
  const title = await project.locator("span:not([aria-hidden])").innerText();
  await input.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/en\/projects\/[^/]+$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
});

test("Escape restores focus, clears the query and resets the active option", async ({
  page,
}) => {
  await page.goto("/no");
  const opener = page.locator('header button[aria-haspopup="dialog"]');
  await opener.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Kommandopalett" });
  const input = dialog.getByRole("combobox");
  await expect(input).toBeFocused();
  await input.press("ArrowUp");
  await expect(dialog.getByRole("option").last()).toBeInViewport();
  await expect(dialog.getByRole("option").last()).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await input.fill("zzz-no-match");
  await expect(dialog.getByRole("status")).toHaveText("Ingen treff");
  await expect(input).not.toHaveAttribute("aria-activedescendant");
  await input.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  await page.keyboard.press("Meta+k");
  await expect(input).toHaveValue("");
  await expect(dialog.getByRole("option").first()).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(dialog.getByRole("option").first()).toBeInViewport();
  await page.mouse.click(4, 4);
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test("the theme action updates the page and persists after reload", async ({
  page,
}) => {
  await page.goto("/no");
  await openPalette(page);
  const input = page.getByRole("combobox");
  await input.fill("mork");
  await expect(page.getByRole("status")).toHaveText("1");
  await input.press("Enter");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

for (const theme of ["dark", "light"]) {
  test(`open palette passes axe in ${theme} mode`, async ({ page }) => {
    await page.addInitScript(
      (value) => localStorage.setItem("theme", value),
      theme,
    );
    await page.goto("/en");
    await openPalette(page);
    await expect(page.getByRole("combobox")).toBeFocused();
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(
      violations.flatMap(({ nodes }) =>
        nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
      ),
    ).toEqual([]);
  });
}

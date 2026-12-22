import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { Header } from "./Header";

vi.mock("next/navigation", () => ({ usePathname: () => "/no" }));

test.each([
  ["no", "Åpne kommandopaletten"],
  ["en", "Open command palette"],
] as const)(
  "the %s header renders a localized, platform-neutral palette button",
  (locale, label) => {
    const html = renderToStaticMarkup(<Header locale={locale} />);
    expect(html).toContain(`<span class="sr-only">${label}</span>`);
    expect(html).toContain('aria-haspopup="dialog"');
    expect(html).not.toMatch(/Ctrl K|⌘K/);
  },
);

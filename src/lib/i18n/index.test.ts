import { expect, test, vi } from "vitest";
import { formatDate, isLocale, locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dictionary";
import { siteConfig } from "@/site.config";

test("only the configured locale segments are accepted", () => {
  expect(locales).toEqual(["no", "en"]);
  expect(siteConfig.defaultLocale).toBe("no");
  expect(isLocale("no")).toBe(true);
  expect(isLocale("en")).toBe(true);
  expect(isLocale("fr")).toBe(false);
});

test.each(locales)("navigation labels resolve in %s", (locale) => {
  const { sections } = getDictionary(locale);
  for (const item of siteConfig.nav) {
    expect(sections[item.labelKey]).toBeTruthy();
  }
});

test("dates preserve the supplied precision and use local month names", () => {
  expect(formatDate("2025", "en")).toBe("2025");
  expect(formatDate("2025", "no")).toBe("2025");
  expect(formatDate("2025-01", "en")).toBe("January 2025");
  expect(formatDate("2025-01", "no")).toBe("januar 2025");
});

test("indexing requires an explicit lowercase true", async () => {
  try {
    for (const value of [undefined, "TRUE", "1", "false", "true"]) {
      vi.stubEnv("SITE_INDEXABLE", value);
      vi.stubEnv("SITE_URL", value ? "https://example.org" : undefined);
      vi.resetModules();
      const { siteConfig: config } = await import("@/site.config");
      expect(config.indexable).toBe(value === "true");
      expect(config.siteUrl).toBe(
        value ? "https://example.org" : "http://localhost:3000",
      );
    }
  } finally {
    vi.unstubAllEnvs();
    vi.resetModules();
  }
});

import { siteConfig, type Locale } from "@/site.config";

export function siteUrl(path: string) {
  const origin = new URL(siteConfig.siteUrl).origin;
  return `${origin}${process.env.BASE_PATH ?? ""}${path}`;
}

export function pageUrl(locale: Locale, path: string) {
  return siteUrl(`/${locale}${path === "/" ? "" : path}`);
}

export function languageAlternates(path: string) {
  return {
    ...Object.fromEntries(
      siteConfig.locales.map((locale) => [locale, pageUrl(locale, path)]),
    ),
    "x-default": pageUrl(siteConfig.defaultLocale, path),
  };
}

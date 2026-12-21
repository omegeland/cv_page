import { locales, type Locale } from "@/site.config";
export { defaultLocale, locales, type Locale } from "@/site.config";
export type { Dictionary } from "@/lib/content/schemas";

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function formatDate(date: string, locale: Locale): string {
  if (date.length === 4) return date;
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}-01T00:00:00Z`));
}

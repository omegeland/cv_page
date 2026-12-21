import { isLocale } from "@/lib/i18n";

// The parent layout restricts static paths to the configured locales.
export function projectLocale(value: string) {
  if (!isLocale(value)) throw new Error(`Unexpected project locale: ${value}`);
  return value;
}

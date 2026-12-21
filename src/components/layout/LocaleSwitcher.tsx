"use client";

import { usePathname } from "next/navigation";
import { VisuallyHidden } from "@/components/ui/VisuallyHidden";
import { locales, type Locale } from "@/site.config";
import { swapLocale } from "./helpers";

type LocaleSwitcherProps = {
  locale: Locale;
  label: string;
  /** A plain anchor needs the deployment prefix spelled out. */
  basePath: string;
};

export function LocaleSwitcher({
  locale,
  label,
  basePath,
}: LocaleSwitcherProps) {
  const pathname = usePathname();

  return locales
    .filter((other) => other !== locale)
    .map((other) => (
      // A full load, so <html lang> and the theme script apply afresh.
      <a
        key={other}
        href={basePath + swapLocale(pathname, locale, other)}
        hrefLang={other}
        className="inline-flex h-9 min-w-9 items-center justify-center rounded-pill px-2 font-mono text-meta text-muted transition-colors hover:text-text"
      >
        {other.toUpperCase()}
        <VisuallyHidden> – {label}</VisuallyHidden>
      </a>
    ));
}

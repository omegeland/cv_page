import type { Metadata } from "next";
import { Document } from "@/components/layout/Document";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { getDictionary } from "@/lib/i18n/dictionary";
import { defaultLocale, locales } from "@/site.config";

export const metadata: Metadata = {
  title: locales
    .map((locale) => getDictionary(locale).notFoundTitle)
    .join(" / "),
};

// One static 404.html serves every locale, so it speaks all of them.
export default function NotFound() {
  const basePath = process.env.BASE_PATH ?? "";
  return (
    <Document lang={defaultLocale}>
      <main className="flex-1 py-28">
        <Container>
          <Heading level={1} size="2xl" className="mb-7">
            {locales.map((locale) => (
              <span key={locale} lang={locale} className="block">
                {getDictionary(locale).notFoundTitle}
              </span>
            ))}
          </Heading>
          <ul className="flex flex-col gap-3">
            {locales.map((locale) => (
              <li key={locale}>
                <a
                  href={`${basePath}/${locale}`}
                  lang={locale}
                  hrefLang={locale}
                  className="text-accent underline underline-offset-4"
                >
                  {getDictionary(locale).backHome}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </main>
    </Document>
  );
}

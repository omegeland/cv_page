import type { Metadata } from "next";
import { getProfile } from "@/lib/content";
import { siteConfig, type Locale } from "@/site.config";
import { languageAlternates, pageUrl } from "./urls";

const ogLocales = { no: "nb_NO", en: "en_GB" };

/** `path` excludes the locale prefix and deployment base path. */
export function buildMetadata(
  locale: Locale,
  path: string,
  page?: { title?: string; description?: string },
): Metadata {
  const profile = getProfile(locale);
  const title = page?.title
    ? `${page.title} – ${profile.name}`
    : `${profile.name} – ${profile.title}`;
  const description = page?.description ?? profile.tagline;
  const canonical = pageUrl(locale, path);
  const image = {
    url: pageUrl(locale, "/og.png"),
    alt: `${profile.name} – ${profile.title}`,
    width: 1200,
    height: 630,
    type: "image/png",
  };
  return {
    title,
    description,
    robots: { index: siteConfig.indexable },
    alternates: { canonical, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: siteConfig.siteName,
      locale: ogLocales[locale],
      alternateLocale: siteConfig.locales
        .filter((other) => other !== locale)
        .map((other) => ogLocales[other]),
      url: canonical,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

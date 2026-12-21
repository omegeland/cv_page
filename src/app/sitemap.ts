import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";
import { languageAlternates, pageUrl } from "@/lib/seo/urls";
import { siteConfig } from "@/site.config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getProjects(siteConfig.defaultLocale);
  const paths = [
    "/",
    "/projects",
    ...projects.map(({ slug }) => `/projects/${slug}`),
  ];
  return paths.flatMap((path) =>
    siteConfig.locales.map((locale) => ({
      url: pageUrl(locale, path),
      alternates: { languages: languageAlternates(path) },
    })),
  );
}

import type { Metadata } from "next";
import { getProfile } from "@/lib/content";
import type { Locale } from "@/site.config";

/**
 * Stub: title and description only. T11 replaces the body.
 * `path` is the page path without the locale prefix: "/" or "/projects".
 * `page` overrides the profile-based defaults.
 */
export function buildMetadata(
  locale: Locale,
  path: string,
  page?: { title?: string; description?: string },
): Metadata {
  const profile = getProfile(locale);
  return {
    title: page?.title
      ? `${page.title} – ${profile.name}`
      : `${profile.name} – ${profile.title}`,
    description: page?.description ?? profile.tagline,
  };
}

import { getProfile } from "@/lib/content";
import type { Locale } from "@/site.config";
import { pageUrl } from "./urls";

export function PersonJsonLd({ locale }: { locale: Locale }) {
  const { name, title, links } = getProfile(locale);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle: title,
    sameAs: [links.github, links.linkedin],
    url: pageUrl(locale, "/"),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}

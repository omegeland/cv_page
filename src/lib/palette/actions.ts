import { getProfile, getProjects } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";
import { actionLabels } from "./labels";
import type { PaletteAction } from "./types";

export function getPaletteActions(locale: Locale): PaletteAction[] {
  const t = getDictionary(locale);
  const labels = actionLabels[locale];
  const { github, linkedin, cv } = getProfile(locale).links;

  function section(
    id: "hero" | keyof typeof t.sections,
    keywords: string[],
  ): PaletteAction {
    return {
      id: `section-${id}`,
      kind: "link",
      group: labels.sections,
      label: id === "hero" ? t.backHome : t.sections[id],
      href: `/${locale}#${id}`,
      keywords: [id, ...keywords],
    };
  }

  return [
    section("hero", ["home", "top", "hjem", "toppen"]),
    section("about", ["profile", "om meg", "profil"]),
    section("experience", ["work", "jobs", "erfaring", "jobb", "arbeid"]),
    section("education", ["studies", "utdanning", "studier"]),
    section("skills", ["languages", "ferdigheter", "kompetanse", "språk"]),
    section("projects", ["portfolio", "prosjekter", "portefølje"]),
    section("volunteering", ["volunteer", "frivillig", "verv"]),
    section("contact", ["connect", "kontakt"]),
    ...getProjects(locale).map(({ slug, title, tags }): PaletteAction => ({
      id: `project-${slug}`,
      kind: "link",
      group: labels.projects,
      label: title,
      href: `/${locale}/projects/${slug}`,
      keywords: [...tags, "project", "prosjekt"],
    })),
    {
      id: "github",
      kind: "link",
      group: labels.links,
      label: "GitHub",
      href: github,
      external: true,
      keywords: ["code", "repository", "kode", "kildekode"],
    },
    {
      id: "linkedin",
      kind: "link",
      group: labels.links,
      label: "LinkedIn",
      href: linkedin,
      external: true,
      keywords: ["network", "profile", "nettverk", "profil"],
    },
    ...(cv
      ? [
          {
            id: "cv",
            kind: "link",
            group: labels.links,
            label: t.downloadCv,
            href: (process.env.BASE_PATH ?? "") + cv.href,
            external: true,
            keywords: ["cv", "resume", "pdf", "download", "last ned"],
          } satisfies PaletteAction,
        ]
      : []),
    {
      id: "language",
      kind: "link",
      group: labels.preferences,
      label: t.switchLanguage,
      // The static document has a locale but no current pathname.
      href: locale === "no" ? "/en" : "/no",
      keywords: [
        "language",
        "språk",
        "english",
        "engelsk",
        "norwegian",
        "norsk",
      ],
    },
    {
      id: "theme",
      kind: "theme",
      group: labels.preferences,
      label: labels.theme,
      keywords: ["theme", "dark", "light", "tema", "mørk", "lys"],
    },
  ];
}

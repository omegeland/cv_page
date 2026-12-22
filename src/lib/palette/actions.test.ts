import { afterEach, describe, expect, it, vi } from "vitest";
import { getProfile, getProjects } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import { locales } from "@/site.config";
import { getPaletteActions } from "./actions";
import { actionLabels } from "./labels";

afterEach(() => vi.unstubAllEnvs());

describe.each(locales)("palette actions for %s", (locale) => {
  const labels = actionLabels[locale];
  const t = getDictionary(locale);
  const { github, linkedin, cv } = getProfile(locale).links;
  const projects = getProjects(locale);

  it("links to each home section in page order", () => {
    const ids = [
      "hero",
      "about",
      "experience",
      "education",
      "skills",
      "projects",
      "volunteering",
      "contact",
    ] as const;
    const sections = getPaletteActions(locale).filter(
      (action) => action.group === labels.sections,
    );
    expect(sections).toMatchObject(
      ids.map((id) => ({
        kind: "link",
        label: id === "hero" ? t.backHome : t.sections[id],
        href: `/${locale}#${id}`,
      })),
    );
    expect(sections[2].keywords).toEqual(
      expect.arrayContaining(["experience", "erfaring", "jobb"]),
    );
  });

  it("includes all projects with their localized titles and searchable tags", () => {
    const actions = getPaletteActions(locale);
    expect(new Set(actions.map(({ id }) => id)).size).toBe(actions.length);
    expect(
      actions.filter((action) => action.group === labels.projects),
    ).toMatchObject(
      projects.map(({ slug, title, tags }) => ({
        kind: "link",
        label: title,
        href: `/${locale}/projects/${slug}`,
        keywords: expect.arrayContaining(tags),
      })),
    );
  });

  it.each([undefined, "/portfolio"])(
    "prefixes only the CV with BASE_PATH %s",
    (basePath) => {
      vi.stubEnv("BASE_PATH", basePath);
      const actions = getPaletteActions(locale);
      expect(
        actions.filter((action) => action.group === labels.links),
      ).toMatchObject([
        { kind: "link", label: "GitHub", href: github, external: true },
        { kind: "link", label: "LinkedIn", href: linkedin, external: true },
        ...(cv
          ? [
              {
                kind: "link",
                label: t.downloadCv,
                href: (basePath ?? "") + cv.href,
                external: true,
                keywords: expect.arrayContaining(["cv", "resume"]),
              },
            ]
          : []),
      ]);
      for (const action of actions) {
        if (action.kind === "link" && !action.external) {
          expect(action.href).toMatch(
            /^\/(no|en)(#[-a-z]+|\/projects\/[-a-z0-9]+)?$/,
          );
        }
      }
    },
  );

  it("offers the other locale and a theme toggle", () => {
    const preferences = getPaletteActions(locale).filter(
      (action) => action.group === labels.preferences,
    );
    expect(preferences).toMatchObject([
      {
        kind: "link",
        label: t.switchLanguage,
        href: locale === "no" ? "/en" : "/no",
      },
      { kind: "theme", label: labels.theme },
    ]);
  });
});

import { renderToStaticMarkup as render } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { getDictionary } from "@/lib/i18n/dictionary";
import { Skills } from "./Skills";

vi.mock(import("@/lib/content"), async (importOriginal) => ({
  ...(await importOriginal()),
  getSkills: (locale) => [
    { category: `Web-${locale}`, items: ["HTML", "CSS"] },
    { category: "Tools", items: ["Git"] },
  ],
  getLanguages: (locale) => [
    { name: `Language-${locale}`, level: "C2" },
    { name: "Second", level: "A1" },
  ],
}));

it.each(["no", "en"] as const)(
  "groups skills and pairs languages with text levels in %s",
  (locale) => {
    const { sections } = getDictionary(locale);
    const html = render(<Skills locale={locale} />);
    expect(html).toContain('id="skills"');
    expect(html).toContain(`>${sections.skills}</h2>`);

    const groups = [
      ...html.matchAll(/<h3[^>]*>(.*?)<\/h3><ul[^>]*>(.*?)<\/ul>/g),
    ];
    expect(
      groups.map(([, heading, list]) => [
        heading,
        [...list.matchAll(/<li[^>]*>(.*?)<\/li>/g)].map(([, item]) =>
          item
            .replace(/<[^>]+>/g, " ")
            .trim()
            .replace(/\s+/g, " "),
        ),
      ]),
    ).toEqual([
      [`Web-${locale}`, ["HTML", "CSS"]],
      ["Tools", ["Git"]],
      [sections.languages, [`Language-${locale} C2`, "Second A1"]],
    ]);
  },
);

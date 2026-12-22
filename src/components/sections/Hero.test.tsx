import { renderToStaticMarkup as render } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getProfile } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import { locales } from "@/site.config";
import { Hero } from "./Hero";

/** As React escapes it, so content with `&` or quotes still matches. */
const escaped = (value: string) => render(<>{value}</>);

describe.each(locales)("Hero (%s)", (locale) => {
  const html = render(<Hero locale={locale} />);
  const profile = getProfile(locale);
  const dictionary = getDictionary(locale);

  it("puts name and title in the only h1, then the tagline", () => {
    const [heading, ...others] = html.match(/<h1[^>]*>.*?<\/h1>/g) ?? [];
    expect(others).toHaveLength(0);
    expect(heading).toContain(escaped(profile.name));
    expect(heading).toContain(escaped(profile.title));
    expect(html).toContain(escaped(profile.tagline));
  });

  it("offers the CV download first when there is one, then the projects anchor", () => {
    const { cv } = profile.links;
    const links = html.match(/<a [^>]*>.*?<\/a>/g) ?? [];
    expect(links).toHaveLength(cv ? 2 : 1);
    if (cv) {
      expect(links[0]).toContain('download=""');
      expect(links[0]).toContain(`href="${cv.href}"`);
      expect(links[0]).toContain(escaped(dictionary.downloadCv));
    } else {
      expect(html).not.toContain('download=""');
    }
    expect(links.at(-1)).toContain('href="#projects"');
    expect(links.at(-1)).toContain(escaped(dictionary.viewProjects));
  });
});

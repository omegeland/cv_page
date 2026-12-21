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

  it("offers the CV download first, then the projects anchor", () => {
    const links = html.match(/<a [^>]*>.*?<\/a>/g) ?? [];
    expect(links).toHaveLength(2);
    expect(links[0]).toContain('download=""');
    expect(links[0]).toContain(`href="${profile.links.cv.href}"`);
    expect(links[0]).toContain(escaped(dictionary.downloadCv));
    expect(links[1]).toContain('href="#projects"');
    expect(links[1]).toContain(escaped(dictionary.viewProjects));
  });
});

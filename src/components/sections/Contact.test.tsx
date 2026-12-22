import { renderToStaticMarkup as render } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getProfile } from "@/lib/content";
import { locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dictionary";
import { Contact } from "./Contact";
import { Volunteering } from "./Volunteering";

describe.each(locales)("Contact (%s)", (locale) => {
  const { github, linkedin, cv } = getProfile(locale).links;
  const { sections, newTabLabel, downloadCv } = getDictionary(locale);
  const html = render(<Contact locale={locale} />);
  const links = html.match(/<a\b[^>]*>.*?<\/a>/g) ?? [];

  it("labels both profiles with the localised new-tab hint", () => {
    expect(html).toContain('id="contact"');
    expect(html).toContain(sections.contact);
    for (const [name, href] of Object.entries({
      GitHub: github,
      LinkedIn: linkedin,
    })) {
      const link = links.find((anchor) => anchor.includes(name));
      expect(link).toContain(`href="${href}"`);
      expect(link).toContain('target="_blank"');
      expect(link).toContain(newTabLabel);
    }
  });

  it("offers the local CV for download with its format and size, if there is one", () => {
    const link = links.find((anchor) => anchor.includes(downloadCv));
    if (!cv) return expect(link).toBeUndefined();
    expect(link).toContain(`href="${cv.href}"`);
    expect(link).toContain('download=""');
    const size = Math.ceil(cv.sizeBytes / 1000).toLocaleString(locale, {
      style: "unit",
      unit: "kilobyte",
    });
    expect(link).toContain(`PDF, ${size}`);
  });

  it("keeps email and phone details out of both sections", () => {
    const markup = html + render(<Volunteering locale={locale} />);
    expect(markup).not.toMatch(/mailto:|tel:|[\w.+-]+@[\w.-]+\.\w+/i);
    expect(markup.replace(/<[^>]+>/g, " ")).not.toMatch(/(?:\d[ ().-]*){8,}/);
  });
});

import { renderToStaticMarkup as render } from "react-dom/server";
import { expect, it } from "vitest";
import { getExperience } from "@/lib/content";
import { locales } from "@/lib/i18n";
import { Experience } from "./Experience";

it.each(locales)("renders every %s entry under its anchor", (locale) => {
  const html = render(<Experience locale={locale} />);
  expect(html).toContain('id="experience"');
  expect(html.match(/<h3 /g)).toHaveLength(getExperience(locale).length);
});

import { renderToStaticMarkup as render } from "react-dom/server";
import { expect, it } from "vitest";
import { getEducation } from "@/lib/content";
import { locales } from "@/lib/i18n";
import { Education } from "./Education";

it.each(locales)("renders every %s entry under its anchor", (locale) => {
  const html = render(<Education locale={locale} />);
  expect(html).toContain('id="education"');
  expect(html.match(/<h3 /g)).toHaveLength(getEducation(locale).length);
});

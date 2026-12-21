import { renderToStaticMarkup as render } from "react-dom/server";
import { expect, it } from "vitest";
import { getVolunteering } from "@/lib/content";
import { locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dictionary";
import { Timeline } from "./Timeline";
import { Volunteering } from "./Volunteering";

it.each(locales)("renders the volunteering timeline in %s", (locale) => {
  const html = render(<Volunteering locale={locale} />);
  expect(html).toContain('id="volunteering"');
  expect(html).toContain(getDictionary(locale).sections.volunteering);
  expect(html).toContain(
    render(<Timeline entries={getVolunteering(locale)} locale={locale} />),
  );
});

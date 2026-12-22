import { renderToStaticMarkup as render } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { formatDate, locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dictionary";
import { Timeline } from "./Timeline";

const ended = {
  organisation: "Fixture school",
  degree: "Fixture degree",
  start: "2019",
  end: "2022-06",
  bullets: [],
};
const ongoing = {
  organisation: "Fixture org",
  role: "Fixture role",
  start: "2023-08",
  bullets: ["Fixture task"],
};
const future = { ...ongoing, role: "Later role", end: "2099-01" };

describe("Timeline", () => {
  it.each(locales)("shows a localised present in %s", (locale) => {
    const html = render(<Timeline entries={[ongoing]} locale={locale} />);
    expect(html).toContain(
      `<time dateTime="2023-08">${formatDate("2023-08", locale)}</time> – ${getDictionary(locale).present}</p>`,
    );
    expect(html.match(/<time /g)).toHaveLength(1);
  });

  it("renders a future end date as an ordinary date", () => {
    const html = render(<Timeline entries={[future]} locale="en" />);
    expect(html).toContain('<time dateTime="2099-01">January 2099</time>');
    expect(html).not.toContain(getDictionary("en").present);
  });

  it("lists role and degree entries newest first", () => {
    const entries = [ended, ongoing];
    const html = render(<Timeline entries={entries} locale="en" />);
    expect(html).toMatch(/^<ol .*Fixture role<\/h3>.*Fixture degree<\/h3>/);
    expect(entries[0]).toBe(ended);
  });

  it("staggers the list items after the section heading, leaving cards independent", () => {
    const html = render(<Timeline entries={[ended, ongoing]} locale="en" />);
    expect(html.match(/<li class="reveal [^>]*--reveal-i:\d+/g)).toEqual([
      expect.stringContaining("--reveal-i:1"),
      expect.stringContaining("--reveal-i:2"),
    ]);
    expect(html).not.toContain("transform");
  });

  it("leaves out the bullet list when there are no bullets", () => {
    expect(render(<Timeline entries={[ended]} locale="en" />)).not.toContain(
      "<ul",
    );
  });
});

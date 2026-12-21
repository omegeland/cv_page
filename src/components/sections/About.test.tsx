import { renderToStaticMarkup as render } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getProfile } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import { locales } from "@/site.config";
import { About } from "./About";

const escaped = (value: string) => render(<>{value}</>);

afterEach(() => vi.unstubAllEnvs());

describe.each(locales)("About (%s)", (locale) => {
  const profile = getProfile(locale);

  it("shows the profile under a localised h2", () => {
    const html = render(<About locale={locale} />);
    expect(html).toContain(
      `>${escaped(getDictionary(locale).sections.about)}</h2>`,
    );
    expect(html).toContain(escaped(profile.about));
  });

  it("reserves the photo's space and describes it", () => {
    const img = render(<About locale={locale} />).match(/<img [^>]*>/)?.[0];
    expect(img).toContain(`alt="${escaped(profile.photo.alt)}"`);
    expect(img).toContain(`width="${profile.photo.width}"`);
    expect(img).toContain(`height="${profile.photo.height}"`);
  });

  it("prefixes the photo with BASE_PATH", () => {
    vi.stubEnv("BASE_PATH", "/sub");
    // next/image wraps the URL in its optimiser outside a Next build.
    expect(decodeURIComponent(render(<About locale={locale} />))).toContain(
      `/sub${profile.photo.src}`,
    );
  });
});

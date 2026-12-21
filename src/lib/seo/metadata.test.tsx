import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { z } from "zod";
import { getProfile, getProjects } from "@/lib/content";
import { defaultLocale, locales } from "@/site.config";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

// Site configuration reads the environment at module load, just like a build.
function deployment(origin: string, basePath: string, indexable?: string) {
  vi.stubEnv("SITE_URL", origin);
  vi.stubEnv("BASE_PATH", basePath);
  vi.stubEnv("SITE_INDEXABLE", indexable);
  vi.resetModules();
}

test.each([
  ["https://root.example", ""],
  ["https://nested.example", "/cv"],
])("metadata and sitemap agree at %s%s", async (origin, base) => {
  deployment(origin + "/", base);
  const { buildMetadata } = await import("./metadata");
  const { default: sitemap } = await import("@/app/sitemap");
  const { default: manifest } = await import("@/app/manifest");
  const root = origin + base;
  const entries = sitemap();
  const paths = [
    "",
    "/projects",
    ...getProjects(defaultLocale).map(({ slug }) => `/projects/${slug}`),
  ];
  expect(entries).toHaveLength(paths.length * locales.length);

  for (const path of paths) {
    const languages = {
      en: `${root}/en${path}`,
      no: `${root}/no${path}`,
      "x-default": `${root}/${defaultLocale}${path}`,
    };
    for (const locale of locales) {
      const canonical = languages[locale];
      const images = [
        expect.objectContaining({
          url: `${root}/${locale}/og.png`,
          type: "image/png",
        }),
      ];
      const metadata = buildMetadata(locale, path || "/");
      expect(metadata.alternates).toEqual({ canonical, languages });
      expect(metadata.openGraph).toMatchObject({ url: canonical, images });
      expect(metadata.twitter).toMatchObject({
        card: "summary_large_image",
        images,
      });
      expect(entries).toContainEqual({
        url: canonical,
        alternates: { languages },
      });
    }
  }
  expect(manifest().start_url).toBe(`${base}/${defaultLocale}`);
  expect(manifest().icons?.map(({ src }) => src)).toEqual([
    `${base}/icon-192.png`,
    `${base}/icon-512.png`,
  ]);
});

test("project titles and descriptions carry through to social cards", async () => {
  const { buildMetadata } = await import("./metadata");
  const page = { title: "Atlas", description: "An interactive map" };
  const metadata = buildMetadata("en", "/projects/atlas", page);
  const copy = {
    title: `${page.title} – ${getProfile("en").name}`,
    description: page.description,
  };
  expect(metadata).toMatchObject({ ...copy, openGraph: copy, twitter: copy });
});

test.each([undefined, "false", "true"])(
  "indexing with SITE_INDEXABLE=%s",
  async (value) => {
    deployment("https://site.example", "/cv", value);
    const { buildMetadata } = await import("./metadata");
    const { default: robots } = await import("@/app/robots");
    const enabled = value === "true";
    expect(buildMetadata("no", "/").robots).toEqual({ index: enabled });
    expect(robots()).toEqual(
      enabled
        ? {
            rules: { userAgent: "*", allow: "/" },
            sitemap: "https://site.example/cv/sitemap.xml",
          }
        : { rules: { userAgent: "*", disallow: "/" } },
    );
  },
);

test.each(locales)(
  "renders only public Person properties for %s",
  async (locale) => {
    deployment("https://site.example", "/cv");
    const content = await import("@/lib/content");
    const profile = { ...getProfile(locale), name: "A </script> B" };
    vi.spyOn(content, "getProfile").mockReturnValue(profile);
    const { PersonJsonLd } = await import("./PersonJsonLd");
    const html = renderToStaticMarkup(<PersonJsonLd locale={locale} />);
    const json = html.match(
      /^<script type="application\/ld\+json">([^<]+)<\/script>$/,
    )?.[1];
    expect(json).toBeDefined();
    const person = z
      .strictObject({
        "@context": z.literal("https://schema.org"),
        "@type": z.literal("Person"),
        name: z.literal(profile.name),
        jobTitle: z.literal(profile.title),
        sameAs: z.array(z.httpUrl()).length(2),
        url: z.httpUrl(),
      })
      .parse(JSON.parse(json!));
    expect(person.sameAs).toEqual([
      profile.links.github,
      profile.links.linkedin,
    ]);
    expect(person.url).toBe(`https://site.example/cv/${locale}`);
  },
);

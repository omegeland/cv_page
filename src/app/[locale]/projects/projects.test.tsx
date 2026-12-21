import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { renderToStaticMarkup as render } from "react-dom/server";
import { afterEach, expect, onTestFinished, test, vi } from "vitest";
import { Projects } from "@/components/sections/Projects";
import * as content from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import { locales } from "@/site.config";
import ProjectPage, {
  generateMetadata as detailMetadata,
  generateStaticParams,
} from "./[slug]/page";
import ProjectsPage, { generateMetadata as indexMetadata } from "./page";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

function fixture() {
  const root = mkdtempSync(join(tmpdir(), "cv-pages-"));
  onTestFinished(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "projects"));
  const loader = content.createContentLoader(root);
  vi.spyOn(content, "getProjects").mockImplementation(loader.getProjects);
  vi.spyOn(content, "getProject").mockImplementation(loader.getProject);

  return (
    slug: string,
    order: number,
    extra: Partial<content.ProjectMeta> = {},
  ) => {
    const dir = join(root, "projects", slug);
    mkdirSync(dir);
    const meta: content.ProjectMeta = {
      slug,
      order,
      featured: true,
      year: 2024,
      title: { en: `Tool ${slug}`, no: `Verktøy ${slug}` },
      summary: { en: "Tracks birds", no: "Sporer fugler" },
      role: { en: "Lead", no: "Leder" },
      status: { en: "Active", no: "Aktiv" },
      tags: ["Rust"],
      links: {},
      ...extra,
    };
    writeFileSync(join(dir, "meta.json"), JSON.stringify(meta));
    for (const locale of locales) {
      writeFileSync(
        join(dir, locale + ".mdx"),
        `## ${locale} body

- **${slug}**

![Map](/images/map.png)

[Docs](https://example.org/docs)

[Home](/${locale})

~~~js
let bird = 1
~~~`,
      );
    }
    return meta;
  };
}

test("home keeps the projects anchor and links only featured cards in order", () => {
  const add = fixture();
  add("later", 3);
  add("hidden", 2, { featured: false });
  add("early", 1);
  const html = render(<Projects locale="en" />);
  expect(html).toContain('id="projects"');
  expect(html).toContain('href="/en/projects"');
  expect(html).toContain("bg-cover-placeholder");
  expect(html).toMatch(/<h3 [^>]*>Tool early<\/h3>.*Tool later/);
  expect(html).not.toContain("Tool hidden");
});

test.each(locales)(
  "a new folder adds a card, static path and detail in %s",
  async (locale) => {
    const add = fixture();
    const params = { locale };
    expect(generateStaticParams({ params })).toEqual([]);
    const slug = "bird-log";
    const meta = add(slug, 1, {
      featured: false,
      cover: {
        src: "/images/cover.png",
        width: 800,
        height: 480,
        alt: { no: "Fugl", en: "Bird" },
      },
      links: {
        repo: "https://example.org/code",
        live: "https://example.org/app",
        demo: "https://example.org/demo",
      },
    });
    vi.stubEnv("BASE_PATH", "/cv");
    const t = getDictionary(locale);
    const props = {
      params: Promise.resolve({ locale, slug }),
      searchParams: Promise.resolve({}),
    };
    expect(generateStaticParams({ params })).toEqual([{ slug }]);
    const index = render(await ProjectsPage(props));
    expect(index.match(/<a /g)).toHaveLength(1);
    expect(index).toContain(`href="/${locale}/projects/${slug}"`);
    expect(index).toContain("<h2 ");
    expect((await indexMetadata(props)).title).toContain(t.allProjects);

    const detail = render(await ProjectPage(props));
    for (const html of [index, detail]) {
      // Outside Next's static build, next/image encodes src in an optimizer URL.
      expect(decodeURIComponent(html)).toContain("/cv/images/cover.png");
      for (const value of [
        meta.title[locale],
        meta.summary[locale],
        meta.status[locale],
        "2024",
        "Rust",
        `alt="${meta.cover?.alt[locale]}"`,
      ]) {
        expect(html).toContain(value);
      }
    }
    expect(await detailMetadata(props)).toMatchObject({
      title: expect.stringContaining(meta.title[locale]),
      description: meta.summary[locale],
    });
    expect(detail).toContain(meta.role[locale]);
    for (const label of [t.repository, t.liveSite, t.demo])
      expect(detail).toContain(label);
    expect(detail.match(/rel="noopener noreferrer"/g)).toHaveLength(4);
    expect(detail).toContain(t.newTabLabel);
    expect(detail).toContain(`>${locale} body</h2>`);
    expect(detail).toContain(`<strong>${slug}</strong>`);
    expect(detail).toContain('src="/cv/images/map.png"');
    expect(detail).toContain(`href="/${locale}"`);
    expect(detail).toContain("<pre ");
    expect(detail).toContain("language-js");
  },
);

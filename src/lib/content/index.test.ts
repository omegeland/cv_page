import {
  mkdirSync,
  mkdtempSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, onTestFinished, test } from "vitest";
import {
  createContentLoader,
  getProfile,
  getUi,
  validateContent,
  type ProjectMeta,
} from "@/lib/content";
import { locales } from "@/site.config";

function withCv(profile: ReturnType<typeof getProfile>) {
  return {
    ...profile,
    links: {
      ...profile.links,
      cv: { href: "/cv/sample.pdf", sizeBytes: 1 },
    },
  };
}

function fixture() {
  const base = mkdtempSync(join(tmpdir(), "cv-content-"));
  onTestFinished(() => rmSync(base, { recursive: true, force: true }));
  const root = join(base, "content");
  const publicDir = join(base, "public");
  mkdirSync(root);
  for (const dir of ["images", "cv"])
    mkdirSync(join(publicDir, dir), { recursive: true });
  writeFileSync(join(publicDir, "images", "sample.webp"), "");
  for (const locale of locales) {
    const dir = join(root, locale);
    mkdirSync(dir);
    const documents = {
      // The real profile has no CV yet; the fixture exercises the optional field.
      profile: withCv(getProfile(locale)),
      ui: getUi(locale),
      experience: [],
      education: [],
      skills: [],
      languages: [],
      volunteering: [],
    };
    const { photo, links } = documents.profile;
    for (const src of [photo.src, links.cv.href])
      writeFileSync(join(publicDir, src), "");
    for (const [name, data] of Object.entries(documents)) {
      writeFileSync(join(dir, name + ".json"), JSON.stringify(data));
    }
  }
  function project(slug: string, order: number) {
    const dir = join(root, "projects", slug);
    mkdirSync(dir, { recursive: true });
    const title = { no: "Eksempel", en: "Example" };
    const meta: ProjectMeta = {
      slug,
      title,
      summary: title,
      role: title,
      status: title,
      year: 2025,
      tags: [],
      links: {},
      featured: true,
      order,
      cover: {
        src: "/images/sample.webp",
        alt: title,
        width: 400,
        height: 300,
      },
    };
    writeFileSync(join(dir, "meta.json"), JSON.stringify(meta));
    for (const locale of locales)
      writeFileSync(join(dir, locale + ".mdx"), "# " + title[locale]);
    return dir;
  }
  const dir = project("first", 2);
  return { root, publicDir, dir, project, ...createContentLoader(root) };
}

test("all checked-in content passes validation", () => {
  expect(validateContent).not.toThrow();
});

test("discovers and orders projects and localizes metadata and source", () => {
  const { project, getProject, getProjects } = fixture();
  project("second", 1);
  expect(getProjects("en").map((item) => item.slug)).toEqual([
    "second",
    "first",
  ]);
  expect(getProject("first", "no")).toMatchObject({
    meta: { title: "Eksempel", cover: { alt: "Eksempel" } },
    source: "# Eksempel",
  });
  expect(getProject("first", "en").source).toBe("# Example");
  expect(() => getProject("../first", "en")).toThrow();
});

test("reports the file and missing field", () => {
  const { root, validateContent } = fixture();
  writeFileSync(join(root, "en", "profile.json"), "{}");
  expect(validateContent).toThrow(/profile\.json[\s\S]*name/);
});

test.each([
  getProfile("no").photo.src.slice(1),
  "cv/sample.pdf",
  "images/sample.webp",
])("requires the referenced file public/%s", (file) => {
  const { publicDir, validateContent } = fixture();
  expect(validateContent).not.toThrow();
  rmSync(join(publicDir, file));
  expect(validateContent).toThrow("no file at public/" + file);
});

test("rejects mismatched locale files", () => {
  const { root, validateContent } = fixture();
  rmSync(join(root, "en", "skills.json"));
  writeFileSync(join(root, "en", "skill.json"), "[]");
  expect(validateContent).toThrow(
    /Missing: skills\.json\nUnexpected: skill\.json/,
  );
});

test("a project slug must match its folder", () => {
  const { root, dir, validateContent } = fixture();
  renameSync(dir, join(root, "projects", "renamed"));
  expect(validateContent).toThrow('slug must match folder "renamed"');
});

test.each(locales)("requires a nonempty %s project translation", (locale) => {
  const { dir, validateContent } = fixture();
  const file = join(dir, locale + ".mdx");
  rmSync(file);
  expect(validateContent).toThrow("Missing: " + locale + ".mdx");
  writeFileSync(file, "  ");
  expect(validateContent).toThrow("empty project body");
});

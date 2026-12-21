import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { locales, type Locale } from "../../site.config.ts";
import {
  educationSchema,
  experienceSchema,
  languagesSchema,
  profileSchema,
  projectMetaSchema,
  skillsSchema,
  slugSchema,
  uiSchema,
  volunteeringSchema,
} from "./schemas.ts";

export type * from "./schemas.ts";

function readJson<T>(file: string, schema: z.ZodType<T>): T {
  try {
    return schema.parse(JSON.parse(readFileSync(file, "utf8")));
  } catch (error) {
    const detail =
      error instanceof z.ZodError ? z.prettifyError(error) : String(error);
    throw new Error(`${file}\n${detail}`, { cause: error });
  }
}

function checkFiles(dir: string, expected: string[]) {
  const actual = readdirSync(dir).filter((name) => name !== ".gitkeep");
  const missing = expected.filter((name) => !actual.includes(name));
  const extra = actual.filter((name) => !expected.includes(name));
  if (missing.length || extra.length) {
    throw new Error(
      [
        dir,
        missing.length && `Missing: ${missing.join(", ")}`,
        extra.length && `Unexpected: ${extra.join(", ")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }
}

export function createContentLoader(root: string) {
  function document<T>(file: string, schema: z.ZodType<T>) {
    return {
      file,
      load: (locale: Locale) => readJson(join(root, locale, file), schema),
    };
  }

  const documents = {
    profile: document("profile.json", profileSchema),
    experience: document("experience.json", experienceSchema),
    education: document("education.json", educationSchema),
    skills: document("skills.json", skillsSchema),
    languages: document("languages.json", languagesSchema),
    volunteering: document("volunteering.json", volunteeringSchema),
    ui: document("ui.json", uiSchema),
  };

  function projectSlugs() {
    return readdirSync(join(root, "projects"))
      .filter((name) => name !== ".gitkeep")
      .sort();
  }

  function projectPath(slug: string) {
    return join(root, "projects", slugSchema.parse(slug));
  }

  function getMeta(slug: string, locale: Locale) {
    const file = join(projectPath(slug), "meta.json");
    const meta = readJson(file, projectMetaSchema);
    if (slug !== meta.slug)
      throw new Error(`${file}: slug must match folder "${slug}"`);
    const { title, summary, status, role, cover } = meta;
    return {
      ...meta,
      title: title[locale],
      summary: summary[locale],
      status: status[locale],
      role: role[locale],
      cover: cover && { ...cover, alt: cover.alt[locale] },
    };
  }

  function getProjects(locale: Locale) {
    return projectSlugs()
      .map((slug) => getMeta(slug, locale))
      .sort((a, b) => a.order - b.order);
  }

  function getProject(slug: string, locale: Locale) {
    const meta = getMeta(slug, locale);
    const file = join(projectPath(slug), locale + ".mdx");
    const source = readFileSync(file, "utf8");
    if (!source.trim()) throw new Error(`${file}: empty project body`);
    return { meta, source };
  }

  function validateContent() {
    checkFiles(root, [...locales, "projects"]);
    const entries = Object.values(documents);
    const files = entries.map((entry) => entry.file);
    for (const locale of locales) {
      const dir = join(root, locale);
      checkFiles(dir, files);
      for (const entry of entries) entry.load(locale);
    }
    for (const slug of projectSlugs()) {
      checkFiles(projectPath(slug), [
        "meta.json",
        ...locales.map((locale) => locale + ".mdx"),
      ]);
      for (const locale of locales) getProject(slug, locale);
    }
  }

  return {
    getProfile: documents.profile.load,
    getExperience: documents.experience.load,
    getEducation: documents.education.load,
    getSkills: documents.skills.load,
    getLanguages: documents.languages.load,
    getVolunteering: documents.volunteering.load,
    getUi: documents.ui.load,
    getProjects,
    getProject,
    validateContent,
  };
}

export const {
  getProfile,
  getExperience,
  getEducation,
  getSkills,
  getLanguages,
  getVolunteering,
  getUi,
  getProjects,
  getProject,
  validateContent,
} = createContentLoader(join(process.cwd(), "content"));

export type Project = ReturnType<typeof getProjects>[number];

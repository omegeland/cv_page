import { z } from "zod";
import { locales } from "../../site.config.ts";

const text = z.string().trim().min(1);
const assetPath = text.regex(
  /^\/(?!\/)[^\\?#\s]+$/,
  "Expected a path under public/",
);
const httpsUrl = z.url({ protocol: /^https$/ });
const image = z.strictObject({
  src: assetPath,
  alt: text,
  width: z.int().positive(),
  height: z.int().positive(),
});

export const profileSchema = z.strictObject({
  name: text,
  title: text,
  tagline: text,
  about: text,
  photo: image,
  links: z.strictObject({
    github: httpsUrl,
    linkedin: httpsUrl,
    // Optional: the CV PDF holds private details, so it is added only once sanitised.
    cv: z
      .strictObject({
        href: assetPath.regex(/\.pdf$/i),
        sizeBytes: z.int().positive(),
      })
      .optional(),
  }),
});

export const dateSchema = z
  .string()
  .regex(/^\d{4}(-(?:0[1-9]|1[0-2]))?$/, "Expected YYYY or YYYY-MM");

const timelineFields = {
  organisation: text,
  start: dateSchema,
  end: dateSchema.optional(),
  bullets: z.array(text),
};
export const experienceSchema = z.array(
  z.strictObject({ ...timelineFields, role: text }),
);
export const educationSchema = z.array(
  z.strictObject({ ...timelineFields, degree: text }),
);
export const volunteeringSchema = experienceSchema;
export const skillsSchema = z.array(
  z.strictObject({
    category: text,
    items: z.array(text).min(1),
  }),
);
export const languagesSchema = z.array(
  z.strictObject({ name: text, level: text }),
);

export const uiSchema = z.strictObject({
  sections: z.strictObject({
    about: text,
    experience: text,
    education: text,
    skills: text,
    languages: text,
    projects: text,
    volunteering: text,
    contact: text,
  }),
  navigation: text,
  skipToContent: text,
  openMenu: text,
  closeMenu: text,
  switchLanguage: text,
  useDarkTheme: text,
  useLightTheme: text,
  present: text,
  downloadCv: text,
  viewProjects: text,
  allProjects: text,
  role: text,
  repository: text,
  liveSite: text,
  demo: text,
  newTabLabel: text,
  notFoundTitle: text,
  backHome: text,
});

const localizedText = z.record(z.enum(locales), text);
export const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Expected a lowercase project slug");
export const projectMetaSchema = z.strictObject({
  slug: slugSchema,
  title: localizedText,
  summary: localizedText,
  year: z.int().min(1000).max(9999),
  role: localizedText,
  status: localizedText,
  tags: z.array(text),
  links: z.strictObject({
    repo: httpsUrl.optional(),
    live: httpsUrl.optional(),
    demo: httpsUrl.optional(),
  }),
  cover: image.extend({ alt: localizedText }).optional(),
  featured: z.boolean(),
  order: z.int().nonnegative(),
});

export type Profile = z.infer<typeof profileSchema>;
export type Experience = z.infer<typeof experienceSchema>[number];
export type Education = z.infer<typeof educationSchema>[number];
export type SkillGroup = z.infer<typeof skillsSchema>[number];
export type Language = z.infer<typeof languagesSchema>[number];
export type Dictionary = z.infer<typeof uiSchema>;
export type ProjectMeta = z.infer<typeof projectMetaSchema>;

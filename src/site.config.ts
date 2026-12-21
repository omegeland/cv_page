export const locales = ["no", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "no";

export const siteConfig = {
  siteUrl: process.env.SITE_URL || "http://localhost:3000",
  siteName: "CV & Portfolio",
  indexable: process.env.SITE_INDEXABLE === "true",
  locales,
  defaultLocale,
  nav: [
    { id: "experience", href: "#experience", labelKey: "experience" },
    { id: "skills", href: "#skills", labelKey: "skills" },
    { id: "projects", href: "#projects", labelKey: "projects" },
    { id: "contact", href: "#contact", labelKey: "contact" },
  ],
} as const;

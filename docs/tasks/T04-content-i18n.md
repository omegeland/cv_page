# T04: Content model, i18n, site config

**Depends on:** T01
**Owns:** `src/app/page.tsx` and `src/app/layout.tsx` (root redirect and its layout), `src/lib/content/`, `src/lib/i18n/`, `src/site.config.ts`, `content/` (schemas' stub files only), `scripts/validate-content.ts`, `docs/content-guide.md`, `docs/adr/0002-i18n.md`
**Do not touch:** components, styling

## Goal
The data contracts everything else renders. Frozen after merge.

## Scope
- Zod schemas for: `profile`, `experience`, `education`, `skills`, `languages`, `volunteering`, `ui`, and project `meta.json` (fields in `docs/PLAN.md` section 2).
- Dates: ISO partial (`YYYY` or `YYYY-MM`); end date optional meaning "present". Export a `formatDate(date, locale)` helper.
- Typed loaders: `getProfile(locale)`, `getExperience(locale)`, ..., `getProjects(locale)`, `getProject(slug, locale)` (returns meta + MDX source). These are the only code that reads `content/`.
- `scripts/validate-content.ts` and `pnpm validate:content`: validates all content, checks every locale has the same files and every project has both `no.mdx` and `en.mdx`. Run it as part of `pnpm build`, and enable the conditional CI step from T02 in the same PR.
- i18n: `locales = ['no','en']`, default `no`, typed dictionary for `ui.json`, `[locale]` route segment with `generateStaticParams`, root `/` redirect page with `noscript` link. No i18n library. Write the ADR.
- `src/site.config.ts`: `siteUrl` (from `SITE_URL`, fallback `http://localhost:3000`), `siteName`, `locales`, `defaultLocale`, `nav` (list of `{ id, href, labelKey }`), `indexable` (from `SITE_INDEXABLE`; true only when it equals `true`).
- Stub content in both locales with minimal valid data (real content is T12).
- Unit tests for schemas, date formatting and loaders (missing field fails, mismatched locale files fail).
- `docs/content-guide.md`: how to add or edit content, how to add a project.

## Done when
- Bad or incomplete content fails `pnpm validate:content` and `pnpm build`.
- Both locales build with stub content.
- Tests pass.

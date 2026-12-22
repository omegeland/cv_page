# Editing CV content

Edit the matching JSON files in both `content/no/` and `content/en/`.
Keep keys unchanged. Use UTF-8, double quotes and no trailing commas. Run
`pnpm validate:content` from the repository root after editing. The same
check runs before `pnpm build`. Fix the reported file and field, then rerun.

The repository is public. Keep phone numbers, email addresses, home addresses
and birth years out of the content. Review downloads and image metadata before
publishing. Exception, decided by the owner on 2026-12-21: the CV PDF holds phone, address
and birth year and is for local use only. It is excluded through
`.git/info/exclude`; do not commit it to this repository without a new decision.
Validation checks the data shape and that the photo, CV and cover files exist
under `public/`. It does not check translation quality. Match the file name's
case exactly: Windows ignores it, but CI and the host may not.

## Locale files

| File                                   | What to edit                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `profile.json`                         | Set `name`, `title`, a one-line `tagline`, `about`, `photo` and `links`. Use HTTPS for `github` and `linkedin`. Optionally give `cv` a PDF `href` and the actual `sizeBytes` (the links and button hide while it is absent; add it only for a PDF without phone, address or birth year). Both locales can use the same file. |
| `experience.json`, `volunteering.json` | List entries in display order with `organisation`, `role`, `start`, optional `end` and a `bullets` array.                                                                                                                                                                                                                    |
| `education.json`                       | Use the same fields with `degree` in place of `role`.                                                                                                                                                                                                                                                                        |
| `skills.json`                          | Give each group a `category` and a nonempty array of `items`.                                                                                                                                                                                                                                                                |
| `languages.json`                       | Give each language a `name` and a written `level`.                                                                                                                                                                                                                                                                           |
| `ui.json`                              | Translate section headings and shared controls. Navigation uses `sections[labelKey]`. Pass `newTabLabel` to external links. The 404 page uses `notFoundTitle` and `backHome`.                                                                                                                                                |

Use `"2025"` or `"2025-08"` for dates. Omit `end` for an ongoing entry.
Keep a planned future end date if known. The timeline can use
`formatDate(date, locale)` from `@/lib/i18n` and the dictionary's `present`
for an omitted end.

Paths start at the public root. For example, `public/images/photo.webp`
becomes `/images/photo.webp`. Leave the deployment prefix out of content.
Images need `src`, descriptive `alt` text and positive pixel `width` and
`height`. Use the actual dimensions of the prepared image.

## Adding a project

1. Create `content/projects/<slug>/`. Use lowercase letters, digits and
   single hyphens between words. The folder name and `slug` must match.
2. Add `meta.json` using the following shape. Supply both translations for
   each localized field. Omit unavailable links and use `{}` if none exist.
   The entire `cover` field is optional.
3. Write nonempty `no.mdx` and `en.mdx` bodies. Keep headings below the
   page title. Only include trusted MDX. Validation checks that both bodies
   exist and contain text. The project page build handles MDX compilation.
4. Run `pnpm validate:content` and `pnpm build`. Project discovery uses the
   folder list. Lower `order` values come first, with ties sorted by slug.
   Set `featured` to include the project on the home page.

```json
{
  "slug": "sample-project",
  "title": { "no": "Eksempel", "en": "Example" },
  "summary": { "no": "Et eksempel.", "en": "An example." },
  "year": 2025,
  "role": { "no": "Utvikler", "en": "Developer" },
  "status": { "no": "Avsluttet", "en": "Completed" },
  "tags": ["TypeScript"],
  "links": { "repo": "https://example.org/repository" },
  "cover": {
    "src": "/images/sample.webp",
    "alt": { "no": "Prosjektoversikt", "en": "Project overview" },
    "width": 960,
    "height": 540
  },
  "featured": true,
  "order": 1
}
```

Supported link keys are `repo`, `live` and `demo`. Each takes an HTTPS URL.

## Reading content in the app

Use the synchronous server loaders from `@/lib/content`. The locale files
map to `getProfile`, `getExperience`, `getEducation`, `getSkills`,
`getLanguages`, `getVolunteering` and `getUi`, each taking a locale.
`getDictionary` from `@/lib/i18n/dictionary` is the same loader as `getUi`.
`getProjects(locale)` returns sorted localized metadata. Use
`getProject(slug, locale)` for `{ meta, source }` including the raw MDX.

Schema and site configuration changes require a dedicated PR.

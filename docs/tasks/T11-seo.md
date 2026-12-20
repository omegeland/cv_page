# T11: SEO

**Depends on:** T04, T05
**Owns:** `src/lib/seo/` (takes over the stub from T05), `src/app/sitemap.ts`, `src/app/robots.ts`, OG image generation, favicons and manifest
**Do not touch:** section components, content schemas, layouts and pages (T05 already calls `buildMetadata`; T09 pages call it too)

## Scope
- `buildMetadata()` helper: title, description, canonical, `alternates.languages` (hreflang incl. `x-default`), Open Graph, Twitter card. Host comes **only** from `site.config.ts`.
- JSON-LD `Person` (name, job title, `sameAs` GitHub and LinkedIn, `url`). No email or phone.
- `sitemap.ts` listing every locale page and project page; `robots.ts`.
- When `site.config.indexable` is false: `robots` disallows all and pages emit `noindex`. When true: normal indexing.
- Static OG image per locale (generated at build; must work with static export).
- Favicon set and web manifest.
- Unit tests for metadata builders (canonical, hreflang, noindex switch).

## Done when
- Changing `SITE_URL` changes every absolute URL; nothing hardcodes a host.
- With `SITE_INDEXABLE` unset every page is noindex and `robots.txt` disallows all.
- JSON-LD validates (Schema.org validator or equivalent).

# T09: Projects index and detail pages

**Depends on:** T05
**Owns:** `src/components/sections/Projects*`, `src/app/[locale]/projects/`, MDX rendering setup
**Do not touch:** `[locale]/page.tsx`, the project schema (frozen in T04)

## Scope
- Home section: shows `featured` projects ordered by `order`, with a link to the index.
- `/[locale]/projects`: all projects as cards (cover, title, summary, year, tags, status).
- `/[locale]/projects/[slug]`: detail page from `meta.json` + MDX body (links, tags, role, year, cover). `generateStaticParams` over all projects and locales.
- MDX rendering with a small component map (headings, links, images, code blocks, lists) using the T03 primitives. Add the MDX dependency in its own early PR.
- Cards are one link target each (no nested interactive elements); external links go through `ExternalLink`.
- Adding a project folder under `content/projects/` creates a card and a page with no code changes. Add a test fixture proving this.
- Not in scope: tag filtering, search, pagination.

## Done when
- Both locales build for every project.
- Missing `no.mdx` or `en.mdx` fails content validation (T04) rather than the page.
- Render tests cover card and detail page.

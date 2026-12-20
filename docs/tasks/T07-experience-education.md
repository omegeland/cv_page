# T07: Experience and Education

**Depends on:** T05
**Owns:** `src/components/sections/Experience*`, `src/components/sections/Education*`, shared `Timeline` component inside those folders, tests
**Do not touch:** `[locale]/page.tsx`, schemas, tokens

## Scope
- Timeline rendering for `experience` and `education` content (same component, two data sets).
- Dates via `formatDate`; missing end date renders a localised "present"; a future end date renders as an ordinary date.
- Semantic markup: ordered list, `<time>` elements.
- Components must work on the home page and later on a standalone `/cv` page (no page-specific assumptions).
- Readable at 320px; timeline decoration is not required to convey information.

## Done when
- Renders the real CV entries correctly in both locales (using content from T12 or stub data).
- Screen reader order is chronological and meaningful.
- Render test covers a "present" entry.

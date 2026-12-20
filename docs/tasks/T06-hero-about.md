# T06: Hero and About

**Depends on:** T05
**Owns:** `src/components/sections/Hero*`, `src/components/sections/About*`, their tests
**Do not touch:** `[locale]/page.tsx`, schemas, tokens

## Scope
- Hero: name, title, one-line value statement, primary call to action (CV download), secondary (projects).
- About: short profile text and profile photo (`next/image`; explicit dimensions, descriptive alt text from content, `priority` only above the fold; files are pre-sized in T12 because the image optimiser is off under static export).
- Reads only through the typed loaders (`getProfile`). No hardcoded copy.
- Works in both themes and both locales, from 320px up.

## Done when
- Responsive, accessible (heading order, alt text), no layout shift from the photo.
- Unit/render test covers both locales.

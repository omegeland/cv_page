# T08: Skills and Languages

**Depends on:** T05
**Owns:** `src/components/sections/Skills*`, tests
**Do not touch:** `[locale]/page.tsx`, schemas, tokens

## Scope
- Skills grouped by category (programming, web, database, DevOps and tools, other) as tags/lists.
- Languages shown with a text level label (for example "Native", "Fluent"), never conveyed by dots or bars alone. A purely decorative visual may be added with `aria-hidden`.
- Reads through typed loaders only.

## Done when
- Accessible list semantics, both locales and themes, 320px up.
- Render test covers grouping and language levels.

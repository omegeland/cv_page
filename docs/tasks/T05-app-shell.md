# T05: App shell and page skeleton

**Depends on:** T03, T04
**Owns:** `src/app/page.tsx` and `src/app/layout.tsx` (integrate the redirect with locale layouts and ensure each page has only one html/body pair), `src/components/layout/`, `src/app/[locale]/layout.tsx`, `src/app/[locale]/page.tsx`, `src/app/not-found.tsx`, stub files in `src/components/sections/`, initial stub `src/lib/seo/metadata.ts`
**Do not touch:** `lib/content` schemas, tokens

## Goal
The frame and the extension points, so section tasks never edit shared files.

## Scope
- `Header` with nav (from `site.config.ts`), mobile menu (keyboard and screen-reader accessible, closes on Escape and on route change), `Footer`, `SkipLink`.
- `ThemeToggle`: sets `data-theme` on `<html>`, dark default, respects stored choice, no flash of wrong theme (inline script before paint), accessible name and state.
- `LocaleSwitcher`: links to the same page in the other locale; sets `lang` on `<html>`.
- `[locale]/layout.tsx`: html, body, fonts, header, footer, `main` landmark. `generateMetadata` calls `buildMetadata()` from the stub `lib/seo/metadata.ts` (title and description only). T11 replaces the stub's body, so the layout is not edited again.
- `[locale]/page.tsx`: composes every section in order. Each section is a stub component in `components/sections/` (`Hero`, `About`, `Experience`, `Education`, `Skills`, `Projects`, `Volunteering`, `Contact`) that renders its heading and placeholder. After this task, section tasks replace the stub's body only.
- One bilingual 404 in `app/not-found.tsx` (with static export it cannot know the locale).

## Done when
- Fully keyboard navigable, with visible focus.
- Theme persists across reloads without flash.
- Locale switch works on every page.
- Skeleton builds for both locales.

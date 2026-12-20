# T03: Tokens, theme and UI primitives

**Depends on:** T00 (decision), T01
**Owns:** `src/styles/`, `src/components/ui/`, font setup
**Do not touch:** content, routes, `components/sections/`, `components/layout/`

## Goal
The design system, frozen once merged.

## Scope
- Implement `docs/design/decision.md` as CSS variables, exposed to Tailwind 4 through `@theme`: colour, type scale, spacing, radius, shadow, motion durations.
- Dark theme is the default; the theme is the `data-theme` attribute on `<html>` (`dark` or `light`), with light values under `[data-theme="light"]`. Both defined as variables, no per-component dark overrides.
- Fonts via `next/font` (self-hosted).
- Primitives in `components/ui/`: `Container`, `Section` (with accessible heading wiring), `Heading`, `Text`, `Button`/`LinkButton`, `Card`, `Tag`, `ExternalLink` (adds `rel` and a screen-reader hint for new tab), `VisuallyHidden`.
- Visible focus style defined once as a token.
- A dev-only `/_ui` showcase is optional; if added it must be excluded from the production export.

## Done when
- Every primitive renders correctly in both themes.
- Contrast for text and accent meets WCAG AA in both themes (document the ratios in `docs/design/tokens.md`).
- No hex values outside the token file.

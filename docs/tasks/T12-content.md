# T12: Content and assets

**Depends on:** T04 (schemas)
**Owns:** `content/`, `public/images/`, `public/cv/`
**Do not touch:** source code, schemas

## Scope
- Final Norwegian content from the owner's CV: profile, experience, education, skills, languages, volunteering.
- English translation (drafted by the agent from the Norwegian, owner reviews). Keep the same keys and files as `no`.
- Projects: `App Launcher` and `BikeFit` as `content/projects/<slug>/` with `meta.json`, `no.mdx`, `en.mdx`. Write short case-study bodies from the CV facts only; do not invent results or numbers. Mark gaps with `TODO(owner)`.
- Profile photo: use the owner's original high-resolution file, not an extraction from the PDF. Export web-ready files at the widths needed (the Next image optimiser is off under static export): WebP/AVIF plus fallback, plus a project cover per project.
- CV PDFs in `public/cv/` (per locale; Norwegian reused for English until an English PDF exists).
- Resolve open items 1 and 3 in `docs/PLAN.md` before publishing: the PDF contains phone, home address and birth year; App Launcher was built for Vizrt and BikeFit's repo belongs to another account. Record the owner's decision in `docs/content-guide.md`.

## Done when
- `pnpm validate:content` passes.
- No `TODO(owner)` remains in published content, or each remaining one is acknowledged by the owner.
- Owner has proofread both locales.

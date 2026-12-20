# T17: Launch checklist

**Depends on:** T12, T13, T14, T15, T16a
**Owns:** `docs/launch-checklist.md`
**Do not touch:** application source (file issues for fixes)

## Checklist to execute and record
- [ ] CI green on `main` (lint, types, tests, build, e2e + axe, Lighthouse).
- [ ] Manual keyboard-only pass and a screen reader pass (NVDA or VoiceOver) on home, projects, one project page, both locales.
- [ ] Both themes reviewed on a phone and a desktop.
- [ ] Contrast spot-check and 200% zoom check.
- [ ] Both locales proofread by the owner; no `TODO` left in content.
- [ ] Built HTML contains no email or phone number.
- [ ] CV PDFs: confirm what the PDF exposes (phone, address, birth year) and that the owner accepts it being public.
- [ ] Permission confirmed for App Launcher (Vizrt) and BikeFit (shared repo) content.
- [ ] Metadata, canonical, hreflang, sitemap, robots, OG image and JSON-LD checked on the deployed URL.
- [ ] Social share preview checked.
- [ ] 404 page, favicon and manifest work.
- [ ] Rollback steps verified in `docs/deploy.md`.
- [ ] Indexing stays off until T16b; record the go/no-go decision.

## Done when
- Every box is checked or has an owner-acknowledged exception, recorded in the file.

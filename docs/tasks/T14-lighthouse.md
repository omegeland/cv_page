# T14: Lighthouse CI and performance budgets

**Depends on:** T02, T05
**Owns:** `lighthouserc.*`, `.github/workflows/lighthouse.yml` (builds `out/` itself)
**Do not touch:** application source (report findings instead)

## Scope
- Lighthouse CI against the static `out/` build for home (both locales), projects index and one project page.
- Assertions: Performance, Accessibility, Best Practices, SEO each at least 0.95 (tune only with a written reason); LCP, CLS and total JS budgets as warnings first, errors once stable.
- Mobile preset as the primary run.
- Report findings to the owning task rather than editing section code.

## Done when
- CI fails when a score or budget regresses.
- Baseline numbers recorded in `docs/performance.md`.

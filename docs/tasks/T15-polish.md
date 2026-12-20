# T15: Motion, responsive QA and print styles

**Depends on:** T06, T07, T08, T09, T10
**Owns:** cross-cutting visual polish; edits to section styles are allowed in this task only, one PR per area
**Do not touch:** content, schemas, frozen tokens (propose token changes in a dedicated PR)

## Scope
- Subtle entrance and hover motion consistent with the T00 direction. Everything honours `prefers-reduced-motion`; no motion is required to understand content.
- Responsive pass at 320, 375, 768, 1024, 1440px, plus text-zoom to 200%. Fix overflow, touch target size (at least 24px, preferably 44px) and spacing.
- Print stylesheet so the home page prints as a clean CV (hide nav and toggle, black on white, expand link URLs).
- Check both themes and both locales (Norwegian strings are often longer).

## Done when
- No horizontal scroll at 320px; no clipped text at 200% zoom.
- Reduced-motion verified.
- T13 and T14 still pass.

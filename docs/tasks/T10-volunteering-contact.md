# T10: Volunteering, Contact and CV download

**Depends on:** T05
**Owns:** `src/components/sections/Volunteering*`, `src/components/sections/Contact*`, tests
**Do not touch:** `[locale]/page.tsx`, schemas, tokens

## Scope
- Volunteering: import the `Timeline` from T07 (soft dependency: do this part after T07 merges). Do not duplicate it.
- Contact: GitHub and LinkedIn links (from `profile.links`) and a CV PDF download button per locale.
- Do **not** render email or phone anywhere on the site.
- PDF link: `download` attribute, file type and size in the label, opens without breaking navigation. File path comes from `profile.links`; the actual file is added in T12.

## Done when
- No email or phone appears in the rendered HTML (add a render test; T13 checks the built HTML).
- Links have accessible names and external-link hints.
- Both locales render.

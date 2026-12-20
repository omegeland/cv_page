# T00: Design direction

**Depends on:** none
**Owns:** `docs/design/`
**Do not touch:** anything outside `docs/design/`

## Goal
Pick one visual direction (techy, dark-leaning) before any UI is built.

## Scope
- Produce 2 to 3 distinct directions as static mockups (HTML + Tailwind, or images). Each covers: hero, a timeline/experience block, a project card, header, both themes where relevant.
- For each direction state: palette (with hex), type pairing, spacing and radius feel, motion mood, how it handles the dark default and a light variant.
- Include contrast ratios for body text and accent on background (WCAG AA minimum).
- Recommend one. The owner decides.
- After the decision, write `docs/design/decision.md` with the chosen palette, fonts and rules. T03 turns this into tokens.

## Done when
- Owner has picked a direction.
- `docs/design/decision.md` lists palette, fonts, radii, spacing scale, motion rules, all passing AA contrast.

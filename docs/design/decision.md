# Design decision: Direction B, Midnight

Chosen by the owner. Reference mockup: [b-midnight.html](b-midnight.html). T03 turns this file into tokens (`:root` CSS variables exposed through Tailwind 4 `@theme`). If this file and the mockup disagree, this file wins.

Feel: modern, calm, techy. Deep navy dark theme by default, soft glow, rounded surfaces, pill controls. Dark is the default; light is a toggle and must look like the same site.

## Colour tokens

| Token | Dark (default) | Light |
|---|---|---|
| `--bg` | `#0b1020` | `#f6f7fc` |
| `--surface` | `#131a2e` | `#ffffff` |
| `--border` | `#243049` | `#dde1f0` |
| `--text` | `#e4e8f5` | `#141a33` |
| `--muted` | `#9aa6c4` | `#4b5578` |
| `--accent` | `#8b9cff` | `#4350d4` |
| `--on-accent` | `#0b1020` | `#ffffff` |
| `--glow` | `rgba(139,156,255,.18)` | `rgba(67,80,212,.10)` |
| `--accent-2` (gradient end) | `#7fe0d0` | `#0d7f72` |

Status colours (`--destructive`, `--success`) are not needed yet. Add them with their own contrast check when first used.

Rules:
- Page background is `--bg` plus one radial gradient of `--glow`, 900x500px, centred at the top. Nothing else is a gradient except the hero accent word and the project cover placeholder.
- `--border` is decorative only. Any control needs a visible state beyond its border (text colour, fill or the focus ring).
- Use `--accent` for links, labels and fills. Text on an accent fill is `--on-accent`.
- Never use `--muted` for text smaller than 12px.
- Gradient text (`--accent` to `--accent-2`) only on one hero phrase at 36px or larger. Never on body or small text.

## Contrast (WCAG 2.x, AA needs 4.5 for text and 3 for large text and UI)

| Pair | Dark | Light | Need |
|---|---|---|---|
| `--text` on `--bg` | 15.47 | 16.02 | 4.5 |
| `--text` on `--surface` | 14.12 | 17.14 | 4.5 |
| `--muted` on `--bg` | 7.78 | 6.84 | 4.5 |
| `--muted` on `--surface` | 7.10 | 7.32 | 4.5 |
| `--accent` on `--bg` | 7.48 | 5.88 | 4.5 |
| `--accent` on `--surface` | 6.83 | 6.29 | 4.5 |
| `--on-accent` on `--accent` | 7.48 | 6.29 | 4.5 |
| `--accent-2` on `--bg` (large text only) | 12.15 | 4.57 | 3 |

All pairs pass AA. Re-run the check in T03 against the final token values; T13 asserts it with axe in both themes. The focus ring uses `--accent` (3:1 or better against both `--bg` and `--surface` in both themes).

## Typography

Self-hosted via `next/font` (Google families, subset `latin` plus `latin-ext` for Norwegian), `display: swap`.

| Role | Family | Weights | Token |
|---|---|---|---|
| Headings, logo | Space Grotesk | 500, 600, 700 | `--font-head` |
| Body, UI | Inter | 400, 500 | `--font-sans` |
| Dates, tags, eyebrow, code | JetBrains Mono | 400 | `--font-mono` |

Scale (rem at 16px root; line height in brackets):

| Step | Size | Use |
|---|---|---|
| `text-sm` | 0.875 (1.5) | Nav, org name, mono meta at 13px |
| `text-base` | 1 (1.65) | Body |
| `text-lg` | 1.15 to 1.2 (1.5) | Hero lead, card titles |
| `text-2xl` | 1.9 (1.2) | Section headings, letter-spacing -0.02em |
| `text-hero` | `clamp(2.6rem, 7vw, 4.6rem)` (1.05) | Hero name, letter-spacing -0.03em |

Body line length stays at or under 65ch; hero lead at or under 54ch.

## Shape and spacing

- Spacing: 4px base. Scale `1 2 3 4 5 6 8 10 12 14 16 20 24` (4px steps, i.e. 4 to 96px). Section vertical padding 56px; hero 112px top, 88px bottom.
- Layout: content column `max-width: 960px`, 24px side padding.
- Radius: `--radius-card: 14px`, `--radius-pill: 999px` (header bar, buttons, language/theme toggles, tags, eyebrow), `--radius-sm: 6px` (inputs, code). Nothing is square.
- Borders: 1px `--border`.
- Shadow: only the accent glow, `0 8px 28px var(--glow)` on the primary button and `0 18px 40px var(--glow)` on a hovered card. No grey drop shadows.

## Components (design rules for T03 to T10)

- **Header:** sticky floating pill, 12px from the top, 56px tall, `--surface` at 80% over `backdrop-filter: blur(10px)`. Without `backdrop-filter` support it falls back to solid `--surface`. Logo left, nav centre-right, language switcher and theme toggle as ghost pills.
- **Buttons:** pill, 15px/600, 12px 24px padding. Primary: `--accent` fill, `--on-accent` text, glow. Secondary: `--surface` fill, `--border`.
- **Card (project):** `--surface`, 1px border, 14px radius, cover image on top, 22px body padding. The whole card is one link.
- **Timeline row (experience, education, volunteering):** a `--surface` card per entry, two columns (160px mono date, then content) that stack below 640px. Org name in `--accent`.
- **Tag:** pill, mono 12px, `--bg` fill, 1px border, `--muted` text.
- **Focus:** 2px `--accent` outline, 3px offset, on every interactive element. Never removed.

## Motion

Principle: **Midnight, alive.** The page reacts to the visitor. Full rules, tokens, budget and per-effect table are in [motion.md](motion.md); this section is the summary. It replaces the older "motion never decorates, no parallax, no looping" rule, which the owner relaxed.

- Allowed: pointer spotlight and glow on the background and cards, card tilt, magnetic buttons, a slow CSS-only aurora behind the hero (pausable), a hero tagline typed once, scroll reveal with stagger, a timeline line that draws on scroll, a scroll progress bar, view transitions (page and theme), a command palette.
- Still forbidden: scroll-jacking, hiding the native cursor, anything that makes text hard to read, autoplay beyond the ambient aurora, animating layout properties.
- Only animate `transform`, `opacity`, `box-shadow`, colour, `clip-path` and `background-position` or custom-property gradients. Never width, height, margin, top or left.
- Content never depends on motion. Every effect is off under `prefers-reduced-motion: reduce`, and pointer effects are also off for touch and coarse pointers.
- Hover on cards keeps its lift and glow (200ms ease-out). Colour and border changes 150ms.
- Theme script runs before paint so there is no flash; first visit follows dark, then the stored choice.

## Dark and light handling

- Default is dark regardless of OS setting. The toggle stores the choice in `localStorage` and sets `data-theme` on `<html>`.
- Both themes use the same layout, radii and spacing; only the tokens in the table above change.
- Print (T15) uses the light tokens on white with no glow, no gradient text, and no sticky header.

## Open points for later tasks

- Cover images for projects need a fallback (the mockup's striped gradient) when a project has none.
- The "Open to new roles" eyebrow in the mockup is placeholder copy; whether to keep it is a content decision for T12.
- Fonts are loaded from Google in the mockup only; the site must not make runtime requests to Google.

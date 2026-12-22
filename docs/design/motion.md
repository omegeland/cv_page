# Motion v2: "Midnight, alive"

The page reacts to the visitor. Colour tokens and layout stay as in [decision.md](decision.md); this file owns everything that moves. It supersedes the earlier "motion never decorates" rule (owner-approved).

## Allowed and forbidden

Allowed: pointer spotlight and glow on background and cards, card tilt, magnetic buttons, an ambient aurora behind the hero (slow, CSS only, pausable), a hero tagline typed once, scroll reveal with stagger, a timeline line that draws on scroll, a scroll progress bar, view transitions (page and theme), a command palette.

Forbidden: scroll-jacking, hiding the native cursor, anything that makes text hard to read, autoplay beyond the ambient aurora, animating layout properties. Focus rings are never removed or covered.

Only animate `transform`, `opacity`, `box-shadow`, colour, `clip-path`, and `background-position` or custom-property gradients. Never `width`, `height`, `margin`, `padding`, `top` or `left`.

## Tokens

Defined in `src/styles/globals.css` (`:root`). Use them; do not hard-code durations or curves.

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrances, hover |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Draws, transitions |
| `--dur-fast` | `150ms` | Colour, border |
| `--dur-base` | `200ms` | Hover lift, glow |
| `--dur-slow` | `600ms` | Reveal, draw |
| `--reveal-distance` | `16px` | Reveal rise |
| `--stagger` | `70ms` | Delay step between siblings |

## Reduced motion and input rules

1. `prefers-reduced-motion: reduce` turns every effect off. The global reset in `globals.css` already kills `animation` and `transition`; effects must not rely on it alone, because JS-driven effects (typing, tilt, magnetic, spotlight) need their own gate.
2. Pointer-based effects (spotlight, cursor ring, tilt, magnetic) run only when `(hover: hover) and (pointer: fine)`. Touch and coarse pointers get the plain page.
3. Content never depends on motion. With JS off, with reduced motion, and before hydration, all text and images are visible and in place.
4. The page never gets horizontal scroll from an effect (clip decorative layers, `overflow: clip` on the wrapper, not on `body`).

### CSS convention: the `motion-ok` guard

Write the effect inside the media query, so reduced motion gets the static page by default instead of having to undo anything:

```css
@media (prefers-reduced-motion: no-preference) {
  .thing {
    transition: transform var(--dur-base) var(--ease-out);
  }
}
```

For pointer effects nest the pointer condition too:

```css
@media (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) {
  /* ... */
}
```

Tailwind: `motion-safe:` is the same guard in a class.

### JS convention

```ts
import { useMotionOk } from "@/lib/motion/useMotionOk";
import { usePointerFine } from "@/lib/motion/usePointerFine";
```

- `useMotionOk(): boolean` is `false` on the server, before mount, and whenever the user prefers reduced motion. It updates live if the setting changes.
- `usePointerFine(): boolean` is `true` only for a device with hover and a fine pointer. Same SSR and live-update behaviour.
- Pointer effects need both: `const on = useMotionOk() && usePointerFine()`.

### Progressive enhancement: `html.js-motion`

The before-paint script (`themeScript`) adds the class `js-motion` to `<html>`. CSS may hide content for an entrance only when that class is present and `prefers-reduced-motion: no-preference` matches. No JS, no class, content visible.

## Scroll reveal

`<Reveal>` (`src/components/effects/Reveal.tsx`) renders an element with class `reveal` and CSS custom properties `--reveal-delay` (from `delay`, in ms) and `--reveal-i` (from `stagger`, an index multiplied by `--stagger`). Base rules live in `globals.css`.

- Browsers with scroll-driven animations (`@supports (animation-timeline: view())`): pure CSS, no JS work.
- Otherwise: a tiny IntersectionObserver in the same client component sets `data-in` once; CSS transitions opacity and transform.
- Unsupported, JS off, or reduced motion: visible, unmoved.

## Hooks for effects

- `Card` renders `class="card"` and `data-spotlight=""`. Style or select them from your own effect CSS; do not edit `Card.tsx` for looks.
- `PointerEffects` (M3) sets `--mx` and `--my` (pixels) on `<html>` (relative to the viewport) and on the `[data-spotlight]` card under the pointer (relative to that card). Spotlight CSS reads them with a fallback, for example `var(--mx, 50%)`.
- Reveal: wrap content in `<Reveal as="li" stagger={i}>`. `stagger` is capped at 8.

## JS budget

No animation library. All new client JS for the whole upgrade stays under about 15 KB gzipped (check with the build's chunk sizes). Prefer CSS; keep client islands small and server components the default. `simple-icons` paths are imported on the server and rendered as inline SVG, so they add no client JS.

## Extension points (who edits what)

Each owner edits only their files; shared files change only in this foundation.

| Extension point | Owner |
|---|---|
| `src/styles/effects/hero.css` | M2 |
| `src/styles/effects/spotlight.css` | M3 |
| `src/styles/effects/skills.css` | M4 |
| `src/styles/effects/scroll.css` | M5 |
| `src/styles/effects/projects.css` | M6 |
| `src/styles/effects/palette.css` | M7 |
| `src/components/effects/HeroBackdrop.tsx` | M2 |
| `src/components/effects/PointerEffects.tsx` | M3 |
| `src/components/effects/SkillIcon.tsx` | M4 |
| `src/components/effects/ScrollProgress.tsx` | M5 |
| `src/components/effects/CommandPalette.tsx` | M7 |

## Per-effect table

| Effect | Owner | Fallback (reduced motion, touch, no JS, unsupported) |
|---|---|---|
| Ambient aurora behind hero (CSS, slow, pausable) | M2 | Static gradient, no animation |
| Typed hero tagline (once) | M2 | Full tagline in the HTML from the start |
| Pointer spotlight and glow (background, cards) | M3 | Existing static page glow |
| Cursor ring (native cursor stays) | M3 | None; native cursor only |
| Card tilt | M3 | Flat card, existing hover lift |
| Magnetic buttons | M3 | Normal buttons |
| Skill icons | M4 | Text tag only |
| Scroll progress bar | M5 | Hidden |
| Timeline line draws on scroll | M5 | Line fully drawn |
| Scroll reveal with stagger | M1 foundation, applied by M5/M6 | Content visible, unmoved |
| Project cards interaction | M6 | Existing hover lift and glow |
| Command palette | M7 | Normal navigation; keyboard-only extra |
| View transitions (page, theme) | M7 | Instant swap |

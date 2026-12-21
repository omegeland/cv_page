# Design tokens and UI primitives

Implements [decision.md](decision.md) (Midnight). Tokens live in
`src/styles/globals.css` and are frozen: change them only in a dedicated PR.
That file is the only place for raw colour values.

## Applying fonts and theme (T05)

`src/styles/fonts.ts` loads Space Grotesk, Inter and JetBrains Mono with
`next/font` (self-hosted, `latin` and `latin-ext`, `swap`). Nothing is loaded
until the root layout imports it. Put the variables on `<html>`, not `<body>`:

```tsx
import { fontVariables } from "@/styles/fonts";
import "@/styles/globals.css";

<html lang={locale} className={fontVariables} data-theme="dark" suppressHydrationWarning>
```

Inter then becomes the default font; `font-head` and `font-mono` select the
others. Without the class the stacks fall back to system fonts. The build
downloads the fonts, so it needs network access; visitors never call Google.

The theme is `data-theme="dark" | "light"` on `<html>`. Dark also applies when
the attribute is missing. The before-paint script and the toggle belong to T05;
the script changes the attribute before hydration, hence
`suppressHydrationWarning`. Do not use Tailwind's `dark:` variant: it follows
the OS setting, not `data-theme`. Colour utilities switch by themselves.

## Tokens

| Group | Utilities |
|---|---|
| Colour | `bg`, `surface`, `border`, `text`, `muted`, `accent`, `on-accent`, `accent-2`, `glow` (for example `bg-surface`, `text-muted`, `border-border`) |
| Font | `font-head`, `font-sans`, `font-mono` |
| Type | `text-xs` (12px, tags), `text-meta` (13px), `text-sm`, `text-base`, `text-lg`, `text-2xl`, `text-hero` |
| Spacing | 4px base: `p-6` is 24px, `py-14` is 56px |
| Width | `max-w-content` (960px) |
| Radius | `rounded-sm` (6px), `rounded-card`, `rounded-pill` |
| Shadow | `shadow-button`, `shadow-card-hover` |
| Motion | `duration-fast` (150ms, the default), `duration-base` (200ms), `duration-enter` (400ms), `animate-enter` (hero only) |
| Effects | `text-gradient` (one hero phrase, 36px or larger), `bg-cover-placeholder` |

Tailwind's default colour palette and shadows are removed, so classes such as
`text-gray-500` or `shadow-lg` produce nothing.

The focus ring is `--focus-ring` (2px `accent`) with `--focus-offset` (3px),
applied to every `:focus-visible` element. With `prefers-reduced-motion:
reduce`, all animations and transitions are off; write hover movement as
`motion-safe:hover:...`.

## Contrast (WCAG 2.x)

`src/styles/tokens.test.ts` asserts these from the CSS. The `glow` rows use the
glow at full strength, stronger than any pixel of the page gradient. AA needs
4.5 for text, 3 for large text and UI.

| Pair | Dark | Light | Need |
|---|---|---|---|
| `text` on `bg` | 15.47 | 16.02 | 4.5 |
| `text` on `surface` | 14.12 | 17.14 | 4.5 |
| `muted` on `bg` | 7.78 | 6.84 | 4.5 |
| `muted` on `surface` | 7.10 | 7.32 | 4.5 |
| `accent` on `bg` | 7.48 | 5.88 | 4.5 |
| `accent` on `surface` | 6.83 | 6.29 | 4.5 |
| `on-accent` on `accent` | 7.48 | 6.29 | 4.5 |
| `accent-2` on `bg` (large text only) | 12.15 | 4.57 | 3 |
| `text` on `bg` under full `glow` | 11.58 | 13.88 | 4.5 |
| `muted` on `bg` under full `glow` | 5.82 | 5.93 | 4.5 |
| `accent` on `bg` under full `glow` | 5.60 | 5.10 | 4.5 |
| `accent-2` on `bg` under full `glow` (large text only) | 9.09 | 3.96 | 3 |

The focus ring is `accent`, so it clears 3:1 on `bg` and `surface`. `border` is
decorative only.

## Primitives (`src/components/ui`)

All are server components and accept `className`. Classes are concatenated, not
merged, so do not use `className` to override a utility the primitive already
sets.

| Primitive | Notes |
|---|---|
| `Container` | 960px column with 24px side padding. |
| `Section` | `id` and `title` required. Renders the `h2`, wires `aria-labelledby`, adds 56px vertical padding. Does not include a `Container`. |
| `Heading` | `level` 1 to 4; `size` (`hero`, `2xl`, `lg`) when the look differs from the level. |
| `Text` | Paragraph. `size` `meta`, `sm`, `base` or `lg` (hero lead, 54ch); others are 65ch. `muted`. |
| `Button`, `LinkButton` | `variant` `primary` or `secondary`. `LinkButton` uses `next/link`, so `basePath` applies; pass `download` for files. |
| `buttonClass()` | Button styling on another element, such as an external call to action. |
| `ExternalLink` | New tab with `rel`. `newTabLabel` is required and must be localised. A `className` replaces the default link style. Do not add `aria-label`: it hides the hint. |
| `Card` | Surface, border, radius, no padding. `interactive` adds hover lift and glow. |
| `Tag` | Mono pill. |
| `VisuallyHidden` | Screen-reader only text. |

For a card that is one link, wrap it:
`<Link href="..." className="block rounded-card"><Card interactive>...</Card></Link>`.

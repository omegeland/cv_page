# T00: Design directions

Status: **decided: B, Midnight.** See [decision.md](decision.md). A and C are kept here for reference only.

Three static mockups. Open each file in a browser; the **Theme** button flips dark and light. Name, text and project are placeholders. Mockups load fonts from Google Fonts; the real site self-hosts them via `next/font` (T03).

| | A: Terminal | B: Midnight | C: Graphite |
|---|---|---|---|
| File | [a-terminal.html](a-terminal.html) | [b-midnight.html](b-midnight.html) | [c-graphite.html](c-graphite.html) |
| Feel | Dev tool, shell prompt | Modern SaaS, soft glow | Editorial, big type, ruled lines |
| Headings | JetBrains Mono | Space Grotesk | Bricolage Grotesque |
| Body | Inter | Inter | IBM Plex Sans |
| Code/meta | JetBrains Mono | JetBrains Mono | IBM Plex Mono |
| Radius | 3px, square | 14px cards, pill buttons | 6px, mostly rules not boxes |
| Spacing | 4px base, tight, 880px column | 4px base, airy, 960px column | 4px base, wide gutters, 1040px, label column left |
| Motion | Blinking cursor, border colour fade (150ms) | Card lift + glow (200ms) | Border and arrow colour only (150ms) |
| Reduced motion | Cursor stops | Lift disabled | All transitions off |
| Dark default | Green-tinted black, phosphor accent | Deep navy, periwinkle accent | Neutral charcoal, amber accent |
| Light variant | Mint-white, forest-green accent | Cool white, indigo accent | Warm paper, burnt-amber accent |

## Palettes

| Token | A dark | A light | B dark | B light | C dark | C light |
|---|---|---|---|---|---|---|
| bg | `#0a0f0d` | `#f4f8f5` | `#0b1020` | `#f6f7fc` | `#121212` | `#faf8f4` |
| surface | `#111916` | `#ffffff` | `#131a2e` | `#ffffff` | `#1b1b1c` | `#ffffff` |
| border | `#1f2d27` | `#cfdcd4` | `#243049` | `#dde1f0` | `#2e2e30` | `#dcd8cf` |
| text | `#d7e5dd` | `#10201a` | `#e4e8f5` | `#141a33` | `#ececea` | `#1a1a18` |
| muted | `#8fa59a` | `#4a5f55` | `#9aa6c4` | `#4b5578` | `#a3a39e` | `#5c5a54` |
| accent | `#4ade80` | `#0f7a3c` | `#8b9cff` | `#4350d4` | `#ffb020` | `#9a5b00` |
| on-accent | `#04130a` | `#ffffff` | `#0b1020` | `#ffffff` | `#1a1200` | `#ffffff` |

## Contrast (WCAG 2.x ratio; AA needs 4.5 for text)

| Pair | A dark | A light | B dark | B light | C dark | C light |
|---|---|---|---|---|---|---|
| text on bg | 14.85 | 15.75 | 15.47 | 16.02 | 15.84 | 16.43 |
| text on surface | 13.74 | 16.89 | 14.12 | 17.14 | 14.55 | 17.43 |
| muted on bg | 7.37 | 6.40 | 7.78 | 6.84 | 7.40 | 6.50 |
| muted on surface | 6.83 | 6.86 | 7.10 | 7.32 | 6.79 | 6.90 |
| accent on bg | 11.09 | 5.06 | 7.48 | 5.88 | 10.24 | 5.12 |
| accent on surface | 10.26 | 5.43 | 6.83 | 6.29 | 9.41 | 5.43 |
| on-accent on accent (buttons) | 10.93 | 5.43 | 7.48 | 6.29 | 10.16 | 5.43 |

All pairs pass AA. Body text and muted text also pass AAA (7.0) in dark; muted in light is 6.4 to 7.3 (AA). B's light headline gradient ends at `#0d7f72` (4.57 on bg).

## Recommendation: A, Terminal

- Most clearly "techy" without being a costume: mono headings and a prompt-style hero read as developer at a glance, which fits recruiters scanning for a dev.
- Cheapest to build and keep accessible: flat borders, no blur or gradients, tiny motion budget. Good for Lighthouse and print (T14, T15).
- Dark default feels native; the light variant stays recognisably the same site.
- Risk: the green accent is common in dev themes. If it feels generic, C is the next pick (more distinctive, more editorial). B is the most polished but the heaviest (blur, gradients, glow) and the least "CV-like".

## Next

Owner picks A, B or C (or a mix, e.g. "A with C's amber"). Then `decision.md` is written with palette, fonts, radii, spacing scale, motion rules and AA results, for T03 to turn into tokens.

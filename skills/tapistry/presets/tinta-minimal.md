# Preset: tinta-minimal

Recommended default for serious, minimalist products. Light surface, near-black
ink, and **a single deep-blue accent**; no decorative shading.

## Character

Editorial and restrained: hierarchy through typography and whitespace, fine
dividers, zero visual noise. Character comes from rhythm and touch, not color.

## Tokens

| Role | Value | Note |
| --- | --- | --- |
| `background` | `#F7F7F5` | Very light warm white |
| `surface` | `#FFFFFF` | Sheets, fields |
| `ink` | `#111111` | Primary text/icon |
| `inkSecondary` | `#6B6B6B` | Supporting text (~5.3:1 on white) |
| `inkTertiary` | `#8A8A8A` | Disabled/decorative only (≥3:1, not for text) |
| `border` | `#E4E4E1` | 1 px decorative hairline |
| `fieldBorder` | `#767676` | Field border (≥3:1) |
| `accent` | `#1D4ED8` | Single accent; buttons/links/state |
| `accentInk` | `#FFFFFF` | Text on accent (~6.7:1) |
| `danger` | `#B42318` | Error/destructive |
| `success` | `#1F7A3E` | Success |
| `warning` | `#9A6700` | Warning |
| `focus` | `#1D4ED8` | Focus ring 2–3 px |

Measured ratios in [`../references/contraste-medido.md`](../references/contraste-medido.md); run `node skills/tapistry/scripts/check-contrast.mjs` to verify them.

## Typography and shape

- Each platform's system font; variants of `tokens.md`.
- Radii: 8 (fields/chips), 12 (cards/sheets); `full` only for pills/avatars.
- Elevation: 1 px border by default; very subtle shadow only for sheets/fab.
- Spacing: 4 pt grid; margins 16–20; sections with 24–32 of whitespace.

## Motion and touch

- Press-in 90 ms (`scale 0.97`, `opacity 0.92`), release spring
  `{ damping: 18, stiffness: 320, mass: 0.7 }`.
- Native platform transitions; state 150 ms.
- Haptics: `selection` on tabs/chips, `light` on toggles/buttons, `medium` on
  primary action, `notification` on result. None on scroll/disabled.

## When to use it

- Productivity apps, management, restrained finance, utilities, reading.
- Professional audiences; an interface that should disappear behind the task.

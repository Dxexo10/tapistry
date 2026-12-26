# Preset: papel-calido

A warm, calm variant of the base preset: cream paper, dark brown ink, and a bronze
accent. Serious and minimalist, but with more warmth.

## Character

Notebook/archive: legible, quiet, never loud. Useful when the content is long-form
text, reading, or personal work.

## Tokens

| Role | Value | Note |
| --- | --- | --- |
| `background` | `#F5F1E8` | Warm paper |
| `surface` | `#FFFDF8` | Fields/sheets |
| `ink` | `#1E1B16` | Primary text |
| `inkSecondary` | `#6B6255` | Supporting text (~5.5:1 on paper) |
| `inkTertiary` | `#877C6E` | Disabled/decorative only (≥3:1, not for text) |
| `border` | `#E4DCCB` | 1 px decorative hairline |
| `fieldBorder` | `#7D7264` | Field border (≥3:1) |
| `accent` | `#8A5A2B` | Restrained bronze |
| `accentInk` | `#FFFFFF` | Text on accent (measure; ~5.8:1) |
| `danger` | `#A92A1F` | Error/destructive |
| `success` | `#2F6B3F` | Success |
| `warning` | `#8F5F00` | Warning |
| `focus` | `#8A5A2B` | Focus ring |

Measured ratios in [`../references/contraste-medido.md`](../references/contraste-medido.md); run `node skills/tapistry/scripts/check-contrast.mjs` to verify them.

## Typography and shape

- System font; if the brand allows, occasional serif headings.
- Radii: 8 / 12; no decorative pill.
- Elevation: 1 px border; shadow only on sheets.
- Same 4 pt grid as `tokens.md`.

## Motion and touch

- Same tokens as `tinta-minimal`; the preset changes color/temperature, not
  physics.
- Haptics identical to the map in `tacto.md`.

## When to use it

- Reading, notes, journaling, education, books, personal tools.
- Avoid it in dense operations that expect cool tones (e.g. analytics).

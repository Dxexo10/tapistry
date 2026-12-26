# Preset: nocturno-suave

Restrained dark theme. Use it only if the brief or the user asks for it, or as an
alternate theme derived from the same semantic tokens. Never as the only default
theme without a request.

## Character

Deep graphite (not pure black), barely elevated surfaces, and a restrained
luminous blue accent. Low glare for nighttime or dark environments.

## Tokens

| Role | Value | Note |
| --- | --- | --- |
| `background` | `#101214` | Main background |
| `surface` | `#191C1F` | Sheets, fields |
| `ink` | `#F2F3F4` | Primary text |
| `inkSecondary` | `#9AA0A6` | Supporting text (~6.4:1 on surface) |
| `inkTertiary` | `#6B7177` | Disabled/decorative only (≥3:1, not for text) |
| `border` | `#2B2F33` | 1 px decorative hairline |
| `fieldBorder` | `#737A82` | Field border (≥3:1) |
| `accent` | `#8AB4F8` | Luminous accent |
| `accentInk` | `#0B1220` | Dark text on accent (~8.2:1) |
| `danger` | `#F97066` | Error/destructive |
| `success` | `#4ADE80` | Success |
| `warning` | `#FBBF24` | Warning |
| `focus` | `#8AB4F8` | Focus ring |

Measured ratios in [`../references/contraste-medido.md`](../references/contraste-medido.md); run `node skills/tapistry/scripts/check-contrast.mjs` to verify them.

## Typography and shape

- System font; weights 500–600 for titles, 400 for body.
- Radii and spacing identical to `tokens.md`.
- Elevation: light-on-dark 1 px border; very soft black shadow only on sheets.
- Avoid pure black backgrounds (`#000`): they tire the eyes and flatten hierarchy.

## Motion and touch

- Same physics tokens; the press state may use `opacity 0.88` + `scale 0.97`.
- Haptics same as the map in `tacto.md`; they do not change with the theme.
- Reduced motion mandatory: no scale or parallax.

## When to use it

- Nighttime apps, editing/media, tools for prolonged use.
- If the project asks for both themes, derive light and dark from the same semantic
  contract.

# Preset: papel-calido

Variante cálida y calmada del preset base: papel crema, tinta marrón oscura y acento
bronce. Serio y minimalista, pero con más temperatura.

## Carácter

Cuaderno/archivo: legible, tranquilo, sin estridencia. Útil cuando el contenido es
texto largo, lectura o trabajo personal.

## Tokens

| Rol | Valor | Nota |
| --- | --- | --- |
| `background` | `#F5F1E8` | Papel cálido |
| `surface` | `#FFFDF8` | Campos/sheets |
| `ink` | `#1E1B16` | Texto principal |
| `inkSecondary` | `#6B6255` | Texto de apoyo (~5,5:1 sobre papel) |
| `inkTertiary` | `#877C6E` | Solo disabled/decorativo (≥3:1, no para texto) |
| `border` | `#E4DCCB` | Filete 1 px decorativo |
| `fieldBorder` | `#7D7264` | Borde de campo (≥3:1) |
| `accent` | `#8A5A2B` | Bronce sobrio |
| `accentInk` | `#FFFFFF` | Texto sobre acento (mide; ~5,8:1) |
| `danger` | `#A92A1F` | Error/destructivo |
| `success` | `#2F6B3F` | Éxito |
| `warning` | `#8F5F00` | Advertencia |
| `focus` | `#8A5A2B` | Anillo de foco |

Ratios medidos en [`../references/contraste-medido.md`](../references/contraste-medido.md); ejecuta `node skills/tapistry/scripts/check-contrast.mjs` para verificarlos.

## Tipografía y forma

- Fuente del sistema; si la marca lo permite, titular puntual en serif.
- Radios: 8 / 12; sin pill decorativo.
- Elevación: borde 1 px; sombra solo en sheets.
- Mismo grid 4 pt que `tokens.md`.

## Movimiento y tacto

- Mismos tokens que `tinta-minimal`; el preset cambia color/temperatura, no la física.
- Haptics igual que el mapa de `tacto.md`.

## Cuándo usarlo

- Lectura, notas, diario, educación, libros, herramientas personales.
- Evítalo en operaciones densas que esperan tonos fríos (p. ej. analytics).

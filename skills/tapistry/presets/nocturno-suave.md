# Preset: nocturno-suave

Tema oscuro sobrio. Úsalo solo si el brief o el usuario lo pide, o como tema
alternativo derivado de los mismos tokens semánticos. Nunca como único tema por
defecto sin pedirlo.

## Carácter

Grafito profundo (no negro puro), superficies apenas elevadas y un acento azul
luminoso contenido. Bajo deslumbramiento para uso nocturno o entornos oscuros.

## Tokens

| Rol | Valor | Nota |
| --- | --- | --- |
| `background` | `#101214` | Fondo principal |
| `surface` | `#191C1F` | Sheets, campos |
| `ink` | `#F2F3F4` | Texto principal |
| `inkSecondary` | `#9AA0A6` | Texto de apoyo (~6,4:1 sobre surface) |
| `inkTertiary` | `#6B7177` | Solo disabled/decorativo (≥3:1, no para texto) |
| `border` | `#2B2F33` | Filete 1 px decorativo |
| `fieldBorder` | `#737A82` | Borde de campo (≥3:1) |
| `accent` | `#8AB4F8` | Acento luminoso |
| `accentInk` | `#0B1220` | Texto oscuro sobre acento (~8,2:1) |
| `danger` | `#F97066` | Error/destructivo |
| `success` | `#4ADE80` | Éxito |
| `warning` | `#FBBF24` | Advertencia |
| `focus` | `#8AB4F8` | Anillo de foco |

Ratios medidos en [`../references/contraste-medido.md`](../references/contraste-medido.md); ejecuta `node skills/tapistry/scripts/check-contrast.mjs` para verificarlos.

## Tipografía y forma

- Fuente del sistema; pesos 500–600 para títulos, 400 para cuerpo.
- Radios y espaciado idénticos a `tokens.md`.
- Elevación: borde 1 px claro-oscuro; sombra negra muy suave solo en sheets.
- Evita fondos negros puros (`#000`): cansan y pierden jerarquía.

## Movimiento y tacto

- Mismos tokens de física; el press state puede usar `opacity 0.88` + `scale 0.97`.
- Haptics igual que el mapa de `tacto.md`; no cambian por tema.
- Reduced motion obligatorio: sin scale ni parallax.

## Cuándo usarlo

- Apps de uso nocturno, edición/medios, herramientas para uso prolongado.
- Si el proyecto pide ambos temas, deriva claro y oscuro del mismo contrato semántico.

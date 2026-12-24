# Preset: tinta-minimal

Predeterminado recomendado para productos serios y minimalistas. Superficie clara,
tinta casi negra y **un solo acento azul profundo**; nada de sombreados decorativos.

## Carácter

Editorial y sobrio: jerarquía por tipografía y espacio, separadores finos, cero
ruido visual. El carácter viene del ritmo y del tacto, no del color.

## Tokens

| Rol | Valor | Nota |
| --- | --- | --- |
| `background` | `#F7F7F5` | Blanco cálido muy leve |
| `surface` | `#FFFFFF` | Sheets, campos |
| `ink` | `#111111` | Texto/icono principal |
| `inkSecondary` | `#6B6B6B` | Texto de apoyo (~5,3:1 sobre blanco) |
| `inkTertiary` | `#8A8A8A` | Solo disabled/decorativo (≥3:1, no para texto) |
| `border` | `#E4E4E1` | Filete 1 px decorativo |
| `fieldBorder` | `#767676` | Borde de campo (≥3:1) |
| `accent` | `#1D4ED8` | Único acento; botones/links/estado |
| `accentInk` | `#FFFFFF` | Texto sobre acento (~6,7:1) |
| `danger` | `#B42318` | Error/destructivo |
| `success` | `#1F7A3E` | Éxito |
| `warning` | `#9A6700` | Advertencia |
| `focus` | `#1D4ED8` | Anillo de foco 2–3 px |

Ratios medidos en [`../references/contraste-medido.md`](../references/contraste-medido.md); ejecuta `node skills/tapistry/scripts/check-contrast.mjs` para verificarlos.

## Tipografía y forma

- Fuente del sistema de cada plataforma; variantes de `tokens.md`.
- Radios: 8 (campos/chips), 12 (cards/sheets); `full` solo pill/avatar.
- Elevación: borde 1 px por defecto; sombra muy sutil solo para sheets/fab.
- Espaciado: grid de 4 pt; márgenes 16–20; secciones con 24–32 de aire.

## Movimiento y tacto

- Press-in 90 ms (`scale 0.97`, `opacity 0.92`), release spring
  `{ damping: 18, stiffness: 320, mass: 0.7 }`.
- Transiciones nativas de plataforma; estado 150 ms.
- Haptics: `selection` en tabs/chips, `light` en toggles/botones, `medium` en acción
  primaria, `notification` en resultado. Nada en scroll/disabled.

## Cuándo usarlo

- Apps de productividad, gestión, finanzas sobrias, utilidades, lectura.
- Públicos profesionales; interfaz que debe desaparecer tras la tarea.

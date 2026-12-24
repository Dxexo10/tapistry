# Tokens de diseño móvil

Los tokens son el contrato visual del proyecto. Si existen, úsalos; si no, define
esta base mínima antes de construir y deriva todo desde tokens semánticos.

## Espaciado y layout

Grid de **4 pt**. Escala de referencia:

| Token | Valor | Uso |
| --- | --- | --- |
| `space-1` | 4 | Separación interna mínima, icono-texto |
| `space-2` | 8 | Entre controles relacionados |
| `space-3` | 12 | Padding interno de campos/chips |
| `space-4` | 16 | Padding de pantalla, separación estándar |
| `space-5` | 20 | Margen lateral de pantalla (por defecto) |
| `space-6` | 24 | Entre grupos |
| `space-8` | 32 | Entre secciones |
| `space-12` | 48 | Bloque hero / respiro grande |

- Márgenes de pantalla: 16–20; consistente en todo el flujo.
- Contenido legible: no estires líneas más allá del ancho natural del teléfono.
- Safe areas: respeta notch/status bar arriba y home indicator (34 pt iOS) abajo;
  ningún control ni texto bajo el indicador ni bajo la barra.

## Tamaños táctiles

| Token | Valor | Nota |
| --- | --- | --- |
| `touch.ios` | 44 pt | Mínimo de las convenciones de interacción de iOS |
| `touch.android` | 48 dp | Mínimo Material 3 |
| `touch.min` | 24 CSS px | Mínimo absoluto WCAG 2.5.8; nunca como objetivo |
| `touch.hitSlop` | 12 | Ampliación invisible en iconos pequeños (4–12) |
| `touch.gap` | 8 | Separación mínima entre targets adyacentes |

- El área táctil real puede ser mayor que el visual (con `hitSlop`), pero el campo
  visual y las etiquetas mantienen control sobre dónde se ve el toque.

## Tipografía

Usa la fuente del sistema de cada plataforma salvo marca definida. Escala base
(ajustable al proyecto, pero fija, sin `clamp`):

| Rol | Tamaño | Peso | Line-height | Uso |
| --- | --- | --- | --- | --- |
| `display` | 34 | 700 | 1.15 | Números o títulos de portada puntuales |
| `title` | 28 | 700 | 1.2 | Título de pantalla |
| `title-2` | 22 | 600 | 1.25 | Sección principal |
| `headline` | 17 | 600 | 1.3 | Encabezado de grupo/card |
| `body` | 16 | 400 | 1.45 | Texto base |
| `body-sm` | 14 | 400 | 1.4 | Texto secundario |
| `label` | 13 | 500 | 1.3 | Labels de campos, botones |
| `caption` | 12 | 400 | 1.35 | Metadatos, pies, ayuda |

- Cifras con `tabular-nums` para no bailar al cambiar.
- Soporta Dynamic Type (`allowFontScaling`); prueba el tamaño máximo.
- No reduzcas el tamaño para que quepa: recorta, divide o pagina.
- Peso 500–600 para control; evita 700+ en párrafos.

## Color y contraste

Roles semánticos (los valores concretos salen del tema del proyecto):

| Rol | Nota |
| --- | --- |
| `background` | Fondo de pantalla |
| `surface` | Superficie de sheet, card, campo |
| `ink` | Texto e icono principal |
| `inkSecondary` | Texto de apoyo, metadatos |
| `inkTertiary` | Solo disabled/decorativo (≥3:1, no para texto); placeholder usa `inkSecondary` |
| `border` | Filete decorativo/separador (no requiere 3:1) |
| `fieldBorder` | Borde de campos y controles que deben distinguirse (≥3:1) |
| `accent` | Único acento interactivo |
| `accentInk` | Texto sobre `accent` |
| `danger` / `success` / `warning` | Estados; nunca suplantan el acento |
| `focus` | Anillo de foco visible (útil con teclado externo) |

Reglas:

- Tema claro por defecto; oscuro solo si el brief lo pide y derivado de los mismos
  tokens semánticos; mide el contraste por separado.
- `border` es filete decorativo; `fieldBorder` identifica campos y controles y debe
  cumplir ≥3:1 contra su superficie y fondo. No los mezcles.
- Contraste mínimo: **4.5:1** texto normal, **3:1** texto grande, componentes,
  bordes de campo y texto de placeholder. Mide cada pareja de roles con script
  (incluidos `focus`, `fieldBorder` e `inkSecondary` como placeholder); pressed y
  disabled aplican opacidad sobre ese par y se verifican en render. `inkTertiary` se
  reserva para disabled/decorativo y debe mantener ≥3:1.
- Un solo acento, como máximo ~10 % de la pantalla.
- Estado nunca solo por color: va con icono, texto o forma.
- Superficies del sistema (selección, caret, scrollbar, barra de estado) desde la
  paleta, no del default azul/gris.

## Radios y elevación

| Token | Valor | Uso |
| --- | --- | --- |
| `radius-sm` | 8 | Campos, chips |
| `radius-md` | 12 | Cards, botones, sheets |
| `radius-full` | 999 | Pill, avatar (no para todo) |

- Elevación: `0` plano con borde 1 px, `1` sombra muy sutil, `2` sheet/modal.
- **Nunca** borde y sombra a la vez como "ghost card"; elige uno.
- Sombras discretas: opacidad baja, blur amplio, nunca como decoración.
- **Radios concéntricos:** al anidar una forma dentro de otra con padding, el radio
  exterior = radio interior + inset (p. ej. card 12 con padding 4 → hijo 8). Si no
  hay inset, comparten radio solo si están al ras; nunca un hijo con radio mayor
  que el padre.
- **Grosores:** un solo grosor (1 px/hairline) para filetes y contornos del sistema;
  el anillo de foco (2–3 px) es la excepción intencional. No mezcles 1 y 2 px sin
  razón.
- **Iconos:** una sola familia y tamaño (24) con trazo consistente; variante clara u
  oscura según el tema/token (no dos assets distintos si el tint basta). Los
  direccionales se espejan en RTL (ver `i18n-rtl.md`); los logos/fotos no.

## Movimiento (tokens)

| Token | Valor | Uso |
| --- | --- | --- |
| `press-in` | timing 90 ms, ease-out, escala 0.97 | Presionar cualquier control |
| `press-out` | spring damping 18, stiffness 320, mass 0.7 | Soltar / cancelar |
| `state-change` | timing 150 ms, ease-out | Cambios de estado, select, toast |
| `transition` | timing 250–300 ms, ease-out | Transición de pantalla estándar |
| `sheet` | spring damping 20, stiffness 260, mass 0.8 | Sheet arrastrable |
| `stagger` | 30–50 ms por elemento | Entrada de lista corta, máximo 5–7 ítems |
| `reduced-motion` | fade 120 ms o instantáneo | Reemplaza scale/parallax |

- Todo movimiento usa solo `transform` y `opacity`.
- Todo token de movimiento se acompaña de su variante reduced-motion en
  `references/movimiento-y-gestos.md`.
- Los valores son defaults; el proyecto puede sobrescribirlos. Nunca inventes
  duraciones largas (>300 ms) en UI.

## Ejemplo mínimo en tokens (adaptable)

```ts
export const tokens = {
  color: {
    background: '#F7F7F5', surface: '#FFFFFF', ink: '#111111',
    inkSecondary: '#6B6B6B', inkTertiary: '#8A8A8A', border: '#E4E4E1',
    fieldBorder: '#767676', accent: '#1D4ED8', accentInk: '#FFFFFF',
    danger: '#B42318', success: '#1F7A3E', warning: '#9A6700', focus: '#1D4ED8',
  },
  space: { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 12: 48 },
  radius: { sm: 8, md: 12, full: 999 },
  touch: { ios: 44, android: 48, min: 24, hitSlop: 12, gap: 8 },
  type: {
    display: 34, title: 28, title2: 22, headline: 17,
    body: 16, bodySm: 14, label: 13, caption: 12,
  },
  elevation: { flat: 0, raised: 1, overlay: 2 },
  motion: {
    pressIn: { duration: 90 },
    pressOut: { damping: 18, stiffness: 320, mass: 0.7 },
    state: { duration: 150 },
    screen: { duration: 280 },
    sheet: { damping: 20, stiffness: 260, mass: 0.8 },
    stagger: { duration: 40 },
    reducedMotion: { duration: 120 },
  },
} as const;
```

La versión copiable y sincronizada está en `assets/tokens.ts`; el tema oscuro de
referencia (preset `nocturno-suave`) se deriva de los mismos roles semánticos.

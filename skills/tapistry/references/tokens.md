# Mobile design tokens

Tokens are the project's visual contract. If they exist, use them; if not, define
this minimum base before building and derive everything from semantic tokens.

## Spacing and layout

**4 pt** grid. Reference scale:

| Token | Value | Use |
| --- | --- | --- |
| `space-1` | 4 | Minimum internal separation, icon-text |
| `space-2` | 8 | Between related controls |
| `space-3` | 12 | Internal padding of fields/chips |
| `space-4` | 16 | Screen padding, standard separation |
| `space-5` | 20 | Screen side margin (default) |
| `space-6` | 24 | Between groups |
| `space-8` | 32 | Between sections |
| `space-12` | 48 | Hero block / large breathing room |

- Screen margins: 16–20; consistent across the whole flow.
- Legible content: do not stretch lines beyond the phone's natural width.
- Safe areas: respect notch/status bar at the top and home indicator (34 pt iOS) at the bottom;
  no control or text under the indicator or under the bar.

## Touch sizes

| Token | Value | Note |
| --- | --- | --- |
| `touch.ios` | 44 pt | Minimum from iOS interaction conventions |
| `touch.android` | 48 dp | Material 3 minimum |
| `touch.min` | 24 CSS px | Absolute WCAG 2.5.8 minimum; never as a target |
| `touch.hitSlop` | 12 | Invisible enlargement on small icons (4–12) |
| `touch.gap` | 8 | Minimum separation between adjacent targets |

- The real touch area can be larger than the visual one (with `hitSlop`), but the visual
  field and labels keep control over where the tap is seen.

## Typography

Use each platform's system font unless a brand is defined. Base scale
(adjustable to the project, but fixed, no `clamp`):

| Role | Size | Weight | Line-height | Use |
| --- | --- | --- | --- | --- |
| `display` | 34 | 700 | 1.15 | Numbers or occasional cover titles |
| `title` | 28 | 700 | 1.2 | Screen title |
| `title-2` | 22 | 600 | 1.25 | Main section |
| `headline` | 17 | 600 | 1.3 | Group/card heading |
| `body` | 16 | 400 | 1.45 | Base text |
| `body-sm` | 14 | 400 | 1.4 | Secondary text |
| `label` | 13 | 500 | 1.3 | Field labels, buttons |
| `caption` | 12 | 400 | 1.35 | Metadata, footers, help |

- Figures with `tabular-nums` so they do not jump when changing.
- Support Dynamic Type (`allowFontScaling`); test the maximum size.
- Do not shrink the size to make it fit: truncate, split or paginate.
- Weight 500–600 for controls; avoid 700+ in paragraphs.

## Color and contrast

Semantic roles (the concrete values come from the project's theme):

| Role | Note |
| --- | --- |
| `background` | Screen background |
| `surface` | Sheet, card, field surface |
| `ink` | Primary text and icon |
| `inkSecondary` | Supporting text, metadata |
| `inkTertiary` | Disabled/decorative only (≥3:1, not for text); placeholder uses `inkSecondary` |
| `border` | Decorative hairline/separator (does not require 3:1) |
| `fieldBorder` | Border of fields and controls that must be distinguishable (≥3:1) |
| `accent` | Single interactive accent |
| `accentInk` | Text over `accent` |
| `danger` / `success` / `warning` | States; they never replace the accent |
| `focus` | Visible focus ring (useful with an external keyboard) |

Rules:

- Light theme by default; dark only if the brief asks for it and derived from the same
  semantic tokens; measure contrast separately.
- `border` is a decorative hairline; `fieldBorder` identifies fields and controls and must
  meet ≥3:1 against its surface and background. Do not mix them.
- Minimum contrast: **4.5:1** normal text, **3:1** large text, components,
  field borders and placeholder text. Measure every pair of roles with the script
  (including `focus`, `fieldBorder` and `inkSecondary` as placeholder); pressed and
  disabled apply opacity over that pair and are verified in render. `inkTertiary` is
  reserved for disabled/decorative and must keep ≥3:1.
- A single accent, at most ~10 % of the screen.
- State never by color alone: it goes with an icon, text or shape.
- System surfaces (selection, caret, scrollbar, status bar) from the
  palette, not from the default blue/gray.

## Radii and elevation

| Token | Value | Use |
| --- | --- | --- |
| `radius-sm` | 8 | Fields, chips |
| `radius-md` | 12 | Cards, buttons, sheets |
| `radius-full` | 999 | Pill, avatar (not for everything) |

- Elevation: `0` flat with 1 px border, `1` very subtle shadow, `2` sheet/modal.
- **Never** border and shadow at the same time as a "ghost card"; choose one.
- Discreet shadows: low opacity, wide blur, never as decoration.
- **Concentric radii:** when nesting one shape inside another with padding, the outer
  radius = inner radius + inset (e.g. card 12 with padding 4 → child 8). If there is
  no inset, they share a radius only if they are flush; never a child with a greater radius
  than the parent.
- **Thicknesses:** a single thickness (1 px/hairline) for hairlines and system outlines;
  the focus ring (2–3 px) is the intentional exception. Do not mix 1 and 2 px for no
  reason.
- **Icons:** a single family and size (24) with a consistent stroke; light or
  dark variant according to the theme/token (not two different assets if the tint is enough). Directional
  icons are mirrored in RTL (see `i18n-rtl.md`); logos/photos are not.

## Motion (tokens)

| Token | Value | Use |
| --- | --- | --- |
| `press-in` | timing 90 ms, ease-out, scale 0.97 | Pressing any control |
| `press-out` | spring damping 18, stiffness 320, mass 0.7 | Release / cancel |
| `state-change` | timing 150 ms, ease-out | State changes, select, toast |
| `transition` | timing 250–300 ms, ease-out | Standard screen transition |
| `sheet` | spring damping 20, stiffness 260, mass 0.8 | Draggable sheet |
| `stagger` | 30–50 ms per element | Short list entrance, at most 5–7 items |
| `reduced-motion` | fade 120 ms or instant | Replaces scale/parallax |

- All motion uses only `transform` and `opacity`.
- Every motion token is accompanied by its reduced-motion variant in
  `references/movimiento-y-gestos.md`.
- The values are defaults; the project can override them. Never invent long
  durations (>300 ms) in UI.

## Minimal token example (adaptable)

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

The copyable, synchronized version is in `assets/tokens.ts`; the reference dark theme
(preset `nocturno-suave`) is derived from the same semantic roles.

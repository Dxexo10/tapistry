# Visual fundamentals

Five foundations that hold up a serious, minimalist interface. If the project already
has tokens or a design system, apply these principles with **its** values; do not
impose new numbers. Token detail is in `tokens.md`.
To turn these fundamentals into an identity of your own and avoid clichés, see
[`direccion-de-arte.md`](direccion-de-arte.md). The laws of perception and decision
applied to mobile are in [`leyes-ux.md`](leyes-ux.md).

| Foundation | What it controls | Where it lives |
| --- | --- | --- |
| **Spacing** (Whitespace) | Grouping, breathing room, rhythm | `tokens.md` 4 pt scale |
| **Hierarchy** (Hierarchy) | Focus, weight, reading order | `tokens.md` + components |
| **Grid** (12 columns) | Alignment and proportion | this file + project layout |
| **Contrast** (Contrast) | Legibility and difference | `tokens.md`, `accesibilidad.md` |
| **Consistency** (Consistency) | Same patterns everywhere | tokens, haptics, motion, copy |

---

## 1. Spacing (Whitespace)

Whitespace is an active element: it separates groups, marks proximity and gives
breathing room. It is not leftover space that has to be filled with cards or adornments.

### Rules

- **4 pt** grid for everything; values come from the scale (`4, 8, 12, 16, 20,
  24, 32, 48`), never from arbitrary numbers.
- **Proximity:** related things go together (8–12); groups, separated (24–32);
  screen margins, 16–20; more whitespace **above** a heading than below it.
- Consistent vertical rhythm: same separation between sections and items across the whole flow.
- **Concentric radii:** if you nest one shape inside another with an inset, the outer
  radius = inner radius + inset (see `tokens.md`).
- Consistent screen margins; text never touches the edge.
- The space around the primary action is larger than that of the secondary
  controls (whitespace also creates hierarchy).
- On mobile: let the thumb zone breathe; bottom button with 16 margin and
  safe area; do not stack controls without separation.
- If the screen ends up empty, do not fill it with decoration: reorganize, group or
  leave the whitespace (a good void is content).

### Avoid

- Different paddings for the same role; sections with uneven whitespace for no reason.
- Content glued to safe areas or to the edge; dense rows with no separator.
- Filling space with cards, a decorative line or a filler icon.

---

## 2. Hierarchy (Hierarchy)

A screen has **one primary focus** and one primary action. Reading order
is created by size, weight, space, contrast and position; color is the last resort.

### Rules

- A single visual focus per screen; a single primary button per visible block.
- Typography: at most **3 levels of emphasis** on one screen (title, group
  heading and body); use the roles from `tokens.md` (`title`, `headline`, `body`, etc.).
- Order hierarchy first by **size and weight**, then by **space** and
  position; color/accent only confirms (≤10 % of surface).
- Group with section headings, thin separators and space; do not give
  everything the same weight.
- One idea per block/screen; secondary content goes in `inkSecondary`, body-sm or lower
  contrast, not competing on size.
- On mobile: title on the left, primary action at the bottom/within thumb reach,
  destructive action visually separated.
- Empty state: message = focus (heading + sentence + CTA), without competing with other controls.

### Avoid

- Several accents or several filled buttons at once.
- Hierarchy through color only; multiple emphasis (bold + color + size) with no need.
- Supporting text at the same size/weight as the main content.

---

## 3. Grid (12 columns)

A **12-column** system with consistent margins and gutter; on mobile it is used
as a flexible grid to align content and scale to tablet.

### Base values (adjustable to the project)

| Token | Mobile | Tablet |
| --- | --- | --- |
| Side margins | 16–20 | 24–32 |
| Gutter between columns | 12–16 | 16–24 |
| Columns | 12 (flexible) | 12 |
| Max content width | — | text 680–720; dashboard 1200 |
| Alignment | to margins and grid | centered with margins |

- Typical mobile split: full screen = 12/12; two blocks = 6+6; three
  figures = 4+4+4; secondary control = 4/12 or 6/12.
- Implement with flex/percentages or the project's utilities; the grid is an alignment
  guide, not a visible grid.
- Snap padding, margins and sizes to the 4 pt scale.
- On small screens (320) prioritize a single column; do not force 12 columns with a large
  gutter that breaks the content.
- Vertically align titles, rows and actions to the same lines;
  misalignment reads as an error.

### Avoid

- Eyeballed measurements that break alignment; "approximate" centered content.
- Grids with different gutter/margins on screens of the same flow.
- A visible decorative grid or columns that force you to shrink typography.

---

## 4. Contrast (Contrast)

Contrast is twofold: **tonal** (luminance/color, WCAG) and **of hierarchy**
(size, weight, space). An interface without contrast looks flat and is unreadable in
sunlight or with low vision.

### Rules

- WCAG AA: normal text **≥4.5:1**, large text and UI elements/icons **≥3:1**.
  Measure every pair of roles with the script in all themes; pressed/disabled apply
  opacity over the base pair and are verified in render.
- Text over image: enough scrim/overlay or avoid text over photos.
- Placeholder does not replace the label; the visible label meets contrast.
- Exercise hierarchy contrast with size, weight and space before relying on color.
- State never by color alone: add an icon, text or shape.
- Accent over background: verify the pair; the accent is not used for small text if
  it does not guarantee 4.5:1.
- Focus visible with ≥3:1 (useful with keyboard/Switch Control).

### Avoid

- Light gray on white to "be minimalist"; unreadable decorative text.
- Nearly invisible borders/inputs (below 3:1).
- Eyeballing ratios; trusting a single theme.

---

## 5. Consistency (Consistency)

Same tokens, same components, same touch gestures and same vocabulary across
the whole app. The user should not have to re-learn every screen; surprise is minimal and
the system is predictable.

### Rules

- A single token system (color, space, typography, radii, elevation, motion,
  haptics) used across all views; zero loose values.
- Same components and states for the same role: all primaries the same,
  all fields the same, all rows the same.
- Same haptics map and same press/state timings on every control.
- Same icon family, same stroke weight and size; same copy voice and names for
  concepts.
- Consistency **with the platform** (iOS/Android): adapt native behavior
  (back, ripple, tabs, insets) without having two visually different apps.
- Every new pattern is documented in the design system/decision log.
- Intentional exceptions (a special screen) are justified and kept
  within the same palette/typography/feel.

### Avoid

- "One-off" variants of buttons, fields or modals per screen.
- Duplicating components instead of extending the primitive.
- Changing paddings/radii/haptics per screen with no domain reason.
- Misunderstood consistency: copying a mistake across the whole product; first define
  the correct pattern and apply it.

---

## Checklist of the five foundations

- [ ] Space: everything on the 4 pt scale; consistent proximity and rhythm.
- [ ] Hierarchy: one focus and one primary per screen; at most 3 levels of emphasis.
- [ ] Grid: alignment to margins/columns; 6+6, 4+4+4; max width on tablet.
- [ ] Contrast: AA measured by roles in all themes; states with opacity verified in render; not color alone.
- [ ] Consistency: single tokens/components/haptics/motion/copy across the whole app.

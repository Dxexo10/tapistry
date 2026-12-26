# Mobile charts and data visualization

A mobile chart is not a shrunk desktop dashboard: it fits in a thumb,
competes with scroll, and must answer a concrete domain question. If the
chart does not change a decision, it is decoration. The color/contrast basis is in
`tokens.md` and `accesibilidad.md`.

## Choosing the chart

| Domain question | Chart | Avoid |
| --- | --- | --- |
| How does it change over time? | Line or light area | Bars if there are many points |
| How do categories compare? | Horizontal bars (long labels) or vertical (few) | Pie with >3 slices |
| How does a total split? | 100 % stacked bar or a list with percentages | 3D pie/donut |
| How is it distributed? | Histogram/box plot if the domain justifies it | A single average as the only truth |
| Relationship between two? | Scatter with few points or a table | Invented trend lines |
| A progress/KPI? | Big number + sparkline or bar | A full chart for one data point |

- One chart = **one idea**. If you need to compare five metrics, use KPI cards
  or separate screens, not five axes.
- Start at zero in bars and areas; truncated axes can lie. If you use
  zoom, indicate it.
- No dual Y axis, no 3D, no shadows/bevels, no decorative gradients, no
  looping animations.
- With little data (<5), consider a list/table instead of a chart; the number with
  a label is clearer.

## Mobile layout and aesthetics

- Clear title + subtitle with period/source; visible unit (€, %, km) and local format
  with `Intl`/`tabular-nums`.
- Few marks and labels: 3–5 ticks maximum; rotate or reduce labels without making them
  illegible; avoid overlap.
- Fine, discreet horizontal grid (`border`); no vertical grid unless
  needed; no box around each chart if the section already delimits it.
- A single accent for the main series; secondary series with gray/`inkSecondary`
  tones and patterns if they compete with color blindness. No rainbow palettes.
- Theme colors (light/dark) and contrast ≥3:1 for strokes/bars; text with
  AA contrast. Verify in both themes.
- Leave breathing room: the chart does not touch the edges; minimum height 180–220 pt and responsive
  to the width; in landscape/tablet reconsider the layout.
- In RTL, the time axis may stay LTR (dates/language direction according to
  product convention) but labels and legend are localized; test it.

## Touch interaction

- **Tap** selects a series/point and shows a tooltip/detail anchored near the
  finger, without covering the point; a second tap or tapping outside closes it. There is no hover.
- Line/crosshair: drag over the chart to inspect values with an optional
  subtle `selection` haptic; do not change the layout when showing the tooltip.
- Interactive legend (series toggle) only if it adds value; buttons ≥44 pt and an accessible
  state; do not depend on it to understand the chart.
- If there is zoom/pan, make it intentional and with a reset button; do not fight the
  screen's vertical scroll.
- `useReducedMotion`: no bar/point entrance animations or long transitions;
  show the final result.

## States and data

- `loading`: skeleton with the shape of the chart (not a centered spinner); partial
  data with an indicator ("data up to today") and without inventing gaps.
- `empty`: explain why there is no data and what to do (change range, create the
  first one); do not draw a flat empty chart without explanation.
- `error`: what failed + retry; keep the selected range.
- A single range/filter per screen; range options with an accessible segmented/chip
  control; keep the selection when returning from the detail.
- Data volume: downsample/aggregate points for mobile (e.g. ≤100 visible points);
  do not pass 10 000 points to SVG.
- If the chart shows sensitive data, avoid copying it to the clipboard/notifications
  (see `seguridad-privacidad.md`).

## Accessibility

- Title and textual summary of the insight ("Sales rose 12 % vs. previous month");
  the chart is not the only source.
- An equivalent accessible table or list (values per period/category) behind
  "View data" or directly below if the domain asks for it.
- Series distinguishable without color: patterns/dashed lines, direct labels,
  symbols; stroke contrast ≥3:1.
- Focusable elements with label/value when selecting points; announce the
  selected value with `AccessibilityInfo.announceForAccessibility` without spam.
- Decorative charts hidden from the reader (`accessibilityElementsHidden`); informative
  ones never depend on the image alone.

## Performance and libraries

- Prefer a maintained library with Reanimated/Skia support from the project
  (e.g. victory-native, gifted-charts, react-native-svg/Skia according to the repo).
  Do not add two chart libraries.
- Limit animations/Reanimated to visible data; memoize series and formatters;
  avoid recalculating scales on every render.
- Measure FPS with scroll and range change on a mid-range device; release resources when
  leaving the screen.

## What to avoid

- 3D pie, decorative gradients, shadows, giant icons with no data.
- Axes with no unit, truncated scales without indication, dual axis.
- Charts that only make sense with hover; tiny legends impossible to tap.
- Excess color/accents; series that are only distinguished by a similar color.
- Infinite animations that do not explain state; decorative charts in the
  dashboard with no action.
- Unlabeled sample data in production or invented figures.

## Checklist

- [ ] One message per chart; type suited to the question and no 3D/gradients.
- [ ] Units/period/localization visible; honest base axis; few labels.
- [ ] Theme palette, without relying on color alone; contrast measured in light/dark.
- [ ] Touch interaction with tooltip/detail, no hover; legend operable if present.
- [ ] loading/empty/error/partial states with an action and no fake data.
- [ ] Title, summary, and an alternative accessible table/list.
- [ ] Limited/aggregated points; performance measured on a real device.
- [ ] Reduced motion respected; RTL and large text tested.

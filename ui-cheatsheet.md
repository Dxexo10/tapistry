# Tapistry — UI cheatsheet

Quick reference for serious, minimalist, tactile mobile screens.
Detail in [`skills/tapistry/SKILL.md`](skills/tapistry/SKILL.md).

## Touch contract (non-negotiable)

- Response on **first contact**: press-in with `withTiming(1, 90ms)`.
- On release: `withSpring(0, { damping: 18, stiffness: 320, mass: 0.7 })`.
- Default press state: `scale 0.97` + `opacity 0.92` (transform/opacity only).
- The visual may shrink; the **touch area may not** (never move the layout).
- States: default · pressed · focus · disabled · loading · error · selected.
- Disabled: `opacity 0.4`, no scale, no haptic.
- Loading: spinner in place of the icon, **stable width**, no repeated haptic.

## Haptics map

| Gesture / action | Haptic (expo-haptics) |
| --- | --- |
| Tab, segment, chip, picker | `selectionAsync` |
| Toggle / switch / secondary button | `impactAsync(Light)` |
| Primary action / confirm | `impactAsync(Medium)` |
| Confirmed destructive | `impactAsync(Heavy)` (rare) |
| Dropping a dragged item in place | `impactAsync(Medium)` |
| Success / error / warning | `notificationAsync(Success/Warning/Error)` |
| Scroll, keyboard, repeats <150 ms, disabled | **never** |

One haptic per intent. A haptic is never the only feedback.

## Targets and typography

- Touch: **44 pt iOS / 48 dp Android**; WCAG minimum 24 CSS px; `hitSlop` on icons.
- Minimum spacing between targets: 8.
- Type scale: display 34 · title 28/22 · headline 17 · body 15–17 · caption 12–13.
- `tabular-nums` figures; support Dynamic Type (`allowFontScaling`).
- Line-height 1.2–1.4; no `clamp`; do not shrink the type to make it fit.

## Spacing, shape, and color

- **4 pt** grid; screen margins 16–20; spacing between sections 24–32.
- Radii: 8 fields · 12 cards/sheets · full only for pills/avatars.
- 1 px border or shadow: elevation once; minimum elevation level.
- `border` is a decorative hairline; `fieldBorder` (fields/controls) must meet ≥3:1.
- Light theme by default; dark only when requested, derived from semantic tokens.
- A single accent (≤10 % of the screen); AA contrast 4.5:1 / 3:1 measured with the script.

## Animation timings

- Press-in 90 ms · state 150 ms · screen transition 250–300 ms.
- `transform` and `opacity` only; springs for release and sheets.
- `useReducedMotion`: no scale/parallax; 120 ms fade or instant state.

## Accessibility

- `accessibilityRole` + `accessibilityLabel` + `accessibilityState` on every control.
- Never rely on color: state = color + icon + text.
- VoiceOver/TalkBack, large text, one-thumb use, and external keyboard verified.
- Drag/swipe always has an accessible alternative (menu or button).

## Visual fundamentals

- **Whitespace:** 4 pt grid; related 8–12, groups 24–32, margins 16–20; space is
  not filled.
- **Hierarchy:** one focus and one primary per screen; size > weight > space >
  color; at most 3 levels of emphasis.
- **Grid (12 columns):** margins 16–20, gutter 12–16; 12 / 6+6 / 4+4+4; max
  content width on tablet.
- **Contrast:** AA 4.5:1 / 3:1 measured per role in each theme with the script;
  states with opacity verified in render; hierarchy also through size/space; never
  color alone.
- **Consistency:** same tokens, components, haptics, motion, and copy across the
  whole app and platform convention.

## Special patterns

- **Tab Bar:** 3–5 tabs with icon + label; `selection` only when switching; clear
  active state and safe area.
- **Bottom sheet:** detents, handle, and close button (alternative to dragging); do
  not nest; keyboard and safe area handled.
- **Swipe Cards:** threshold ~1/3 of the width or velocity; `medium` haptic on
  decision; alternative buttons and "Undo".
- **Onboarding Carousel:** ≤3 pages, visible "Skip", no autoplay; announces
  "Step X of Y"; do not ask for permissions up front.
- **FAB:** one per screen, 56 dp, primary action, `medium` haptic;
  `accessibilityLabel` with the specific action.

## Components with rules

- **Badge:** state or category with text; never color alone; counter max. "99+".
- **Tooltip:** brief, non-critical contextual help, tap or long press; one at a
  time; if long or actionable use Sheet/Dialog.
- **Skeleton:** mirrors the real layout; 1.5 s pulse or static with reduced motion.
- **Snackbar / Toast:** one at a time, above the bottom safe area, auto-dismiss ~4 s
  (errors persist until dismissed), announced to the screen reader, optional action.
- **Modal:** Sheet for short tasks; Dialog only for critical confirmation; never the
  first option for a form.

## Bans

- Text gradient, decorative glass/blur, nested cards.
- Side color border > 1 px; border + shadow at once.
- Emoji as icon; different font families without a reason.
- Spinner centered in the content; modal as the first option.
- Haptic on scroll, keyboard, or every tap; decorative looping animation.
- Invented data, figures, or claims.

## Quick Definition of Done

- [ ] Primary task solved; one clear focus per screen.
- [ ] Press feedback on everything interactive; haptic per the map.
- [ ] States: loading, empty, error, no permission, offline.
- [ ] 320/375/430 px, safe areas, keyboard, Dynamic Type.
- [ ] Measured contrast; reduced motion; VoiceOver/TalkBack.
- [ ] Lint, typecheck, tests, and build pass (or it is stated).

# Mobile accessibility

Goal: **WCAG 2.2 AA** applied to touch screens, with screen readers, large text,
keyboard, and system preferences. Accessibility is not a final layer: it is
designed together with the flow.

## WCAG 2.2 map relevant on mobile

| Criterion | What it demands here |
| --- | --- |
| 1.4.3 / 1.4.11 Contrast | Text 4.5:1 (normal) / 3:1 (large); UI components and borders 3:1 |
| 1.4.10 Reflow | No horizontal scroll with zoom/text enlargement; content reflows |
| 2.1.1 Keyboard | Everything operable with an external keyboard/Switch Control; focus visible |
| 2.4.11 Focus Not Obscured (AA, 2022) | Focus is not hidden by header/sticky/bars |
| 2.5.7 Dragging Movements (AA, 2022) | Every drag gesture has an alternative (button/menu) |
| 2.5.8 Target Size (AA, 2022) | Minimum 24 CSS px; this skill recommends 44 pt / 48 dp |
| 3.3.1/3.3.2 Errors | Errors identified, described, and associated with the field |
| 4.1.2 Name, role, value | Every control exposes role, label, and state to the reader |
| 4.1.3 Status messages | Changes (errors, success, loading) are announced without moving focus |

## Target size and spacing

Target size and distance to the target matter (Fitts's law, see
[`leyes-ux.md`](leyes-ux.md)).

- Real touch target ≥ **44 pt iOS** / **48 dp Android**; absolute minimum 24 CSS px.
- Visually small icons (20–24) are enlarged with `hitSlop` without enlarging the glyph.
- Minimum spacing of 8 between targets; avoid adjacent buttons in dense bars.
- Press feedback can shrink the visual, but the touch area stays stable.
- Full buttons and rows are targets, not just the text/icon.

## Screen reader (VoiceOver / TalkBack)

- `accessibilityRole`: `button`, `header`, `link`, `switch`, `checkbox`, `tab`,
  `radio`, `image`, `adjustable` according to the real control.
- `accessibilityLabel`: clear, short name; if the visible text is already clear, do
  not duplicate it with an odd description.
- `accessibilityHint`: only when the result of the action is not obvious.
- `accessibilityState`: `disabled`, `selected`, `checked`, `busy`, `expanded`.
- Group related information with `accessible`/`accessibilityLabel` combined
  in rows (title + subtitle) if read separately they lose meaning.
- Logical reading order synchronized with the visual; avoid decorative elements
  in the order (hide them with `importantForAccessibility="no"` / `accessibilityElementsHidden`).
- Announce dynamic changes: `AccessibilityInfo.announceForAccessibility(msg)` or the
  equivalent, and `liveRegion` on Android where applicable.
- Sheet/modal: `accessibilityViewIsModal` (iOS) and focus on the first control; on close,
  return focus to the trigger.
- Real test with VoiceOver (swipe right = focus element, swipe = next/previous)
  and TalkBack (explore by touch); do not just trust props.

## Large text and Dynamic Type

- Allow system scaling (`allowFontScaling`); avoid aggressive `maxFontSizeMultiplier`
  except on decorative graphic labels.
- Test with the system maximum size and with accessibility "larger text".
- No fixed heights that cut text: use min-height and flexWrap in rows/buttons.
- Truncation only with an alternative (detail, expand); do not cut without notice.
- Numbers with `tabular-nums`; avoid narrow columns that break with scaling.
- Reflow at the equivalent of 320 CSS px: one column, no horizontal scroll.

## Color and state

- Never communicate state with color alone: add an icon, text, or shape.
- Contrast measured with a script per role pair in each theme (text, UI, focus,
  borders, placeholder); states that apply opacity (pressed/disabled) are
  verified at render. Do not eyeball it.
- Text over images: use a sufficient overlay/scrim or avoid text over a photo.
- Field border, icon, and focus must have ≥3:1 against their background.
- Placeholder is not a label; the visible label must meet contrast.

## Reduced motion

- Detect `useReducedMotion()` or `AccessibilityInfo.isReduceMotionEnabled`, with
  a subscription to changes.
- Disable scale, parallax, stagger, and decorative transitions; use a 120 ms fade
  or an instant state.
- Do not remove the visual state change or the haptic (a separate channel).
- Avoid video/carousel autoplay with movement and no pause control.

## Accessible forms

- Visible label + association (`accessibilityLabel`); not just a placeholder.
- Keyboard type and autofill (`textContentType` iOS, `autoComplete` Android).
- Error associated with the field and announced; not just a red border.
- Submit button with a label that states the action ("Save changes", not "OK").
- Guard against unsaved changes with an accessible dialog.

## Accessible actions and programmatic focus

- `accessibilityActions`/`onAccessibilityAction` for complex gestures (swipe
  cards, reordering, row actions): expose alternatives ("Keep", "Discard",
  "Move up", "Delete") that the reader can invoke without a fine gesture.
- Modern `accessibilityRole`/`aria-*` (`aria-label`, `aria-selected`,
  `aria-busy`, `aria-live` if the RN version supports them): unify with the project's
  `accessibility*` props without duplicating names.
- Programmatic focus movement: when opening an overlay, go to the first control/title;
  when closing, return to the trigger; after a failed submit, focus the first error or
  the summary. Use refs/`focusable` and announce the reason.
- `accessibilityLanguage`/locale if the text mixes languages; avoid the reader
  mispronouncing codes/dates.
- Live regions / `announceForAccessibility` with a queue: do not announce every keystroke or
  duplicate messages; one announcement per relevant change (load completed, error,
  "Undone").
- `accessibilityHint` only when the result is not obvious; do not use it to
  repeat the label.

## System preferences and controls

- Respect **Bold Text**, **Increase Contrast**, **Reduce Transparency**, and
  **Reduce Motion** (iOS) and the equivalent Android settings: do not assume fixed
  colors or transparencies; check the appearance with these options enabled.
- **Switch Control / Voice Control / external keyboard:** everything operable without fine
  gestures, with visible focus, logical order, and `Enter`/`Escape`; drags have an
  actionable alternative.
- Large text with `allowFontScaling` on all UI texts; images with
  alternative text and charts with an alternative description/table.
- Do not use `maxFontSizeMultiplier` to hide layout problems.

## Media, charts, and data

- Informative images with a descriptive `accessibilityLabel`/alt (not the file
  name); decorative ones hidden from the reader (`accessibilityElementsHidden`/
  `importantForAccessibility="no"`).
- Charts: title, textual summary of the trend, and an equivalent accessible table/list;
  do not rely on color alone (use patterns/labels).
- Video/audio: accessible controls, subtitles/captions if there is voice, pause on
  exit, and no autoplay with sound.
- Maps: accessible markers with a label and an alternative in a list; avoid maps as
  the only representation of an address.

## Tools and review

- **Accessibility Inspector** (iOS) and **Accessibility Scanner**/TalkBack (Android):
  audit roles, labels, contrast, and targets; fix the real warnings.
- **React Native DevTools / inspector** to verify the accessibility tree and props;
  RNTL tests with role/label/state asserts.
- Manual review per release: full walkthrough with VoiceOver and TalkBack,
  large text, reduced motion, and external keyboard/Switch Control.
- Document known accessibility limitations in the project (e.g.
  maps/WebView) and their alternative.

## Keyboard and external controls

- With an external keyboard/Switch Control: visible focus, logical order, `Enter` activates,
  `Escape` closes sheets/dialogs.
- Avoid focus traps; when closing an overlay, return focus to the origin.
- Touch targets and texts also work with Switch Control (no fine gestures).

## Haptics and screen readers

- The haptic is a reinforcement, never the only or main cue for an action.
- A screen reader + haptic at the same time must agree in meaning.

## Manual checklist

- [ ] Every control has role, label, and state in VoiceOver/TalkBack.
- [ ] Reading order matches the visual; decorative elements hidden.
- [ ] Targets ≥44/48 with spacing ≥8; `hitSlop` on icons.
- [ ] Text at maximum size with no cuts or overlaps.
- [ ] Contrast measured per role in all themes; opacity states verified at render.
- [ ] Form errors announced and recoverable.
- [ ] Focus visible with keyboard; Escape closes overlays; focus returned on close.
- [ ] Drags with an alternative; state never by color alone.
- [ ] Reduced motion respected; state still understandable.
- [ ] Complex gestures with `accessibilityActions`; programmatic focus in overlays and
      errors; live regions without noise.
- [ ] Bold Text / Increase Contrast / Reduce Transparency / Switch Control tested.
- [ ] Media with alt; charts with a summary and an alternative table.
- [ ] Reviewed with Accessibility Inspector/Scanner and a reader on device.

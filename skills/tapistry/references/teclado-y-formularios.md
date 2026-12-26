# Keyboard and mobile input

The keyboard is half of any mobile form. If it covers the field, resizes halfway,
loses focus or doesn't have the right key, the task becomes
friction. This reference covers keyboard behavior; the form
rules are in [`formularios.md`](formularios.md).

## Per-platform matrix

| Aspect | iOS | Android |
| --- | --- | --- |
| Adjustment | `KeyboardAvoidingView` `behavior="padding"` + header `keyboardVerticalOffset` | Native adjustment (`adjustResize`) + edge-to-edge considered |
| Scroll with keyboard | `automaticallyAdjustKeyboardInsets` (ScrollView) | Check `windowSoftInputMode`; avoid double padding |
| Dismiss on scroll | `keyboardDismissMode="interactive"` | `keyboardDismissMode="on-drag"` |
| Return key | `returnKeyType` `next`→`done`; `blurOnSubmit` | Same; chain focus with `onSubmitEditing` |
| Bar above keyboard | `InputAccessoryView` / toolbar | Project toolbar or own fixed bar |
| Number keyboard | `keyboardType="decimal-pad"` + `inputMode="decimal"` | `inputMode="decimal"` (avoids Latin keyboard if unavailable) |
| External keyboard | Cmd+Enter, Tab, Escape | Tab, Enter, Escape |
| Hardware/gestures | Safe area + keyboard; don't fix the height | Edge-to-edge: consume keyboard insets |

- Use `inputMode` for the semantic type (`text`, `email`, `numeric`, `decimal`,
  `tel`, `url`, `search`) and `keyboardType` for the visual variant when applicable.
- `react-native-keyboard-controller` (if the project supports it) provides
  `KeyboardAwareScrollView` and reliable transitions on both platforms; detect
  what the repo uses before adding it.
- On Android, check the behavior with the gesture bar and with 3 buttons:
  the active field must never end up under the bar or under the
  suggestion bar.

## Active field and scroll

- The focused field must be **visible** when the keyboard opens: scroll to the
  field (with the context of its label and its error if present), not just to the input.
- Reserve space for the error message; don't change the field height when
  showing it.
- `ScrollView`/list with `keyboardShouldPersistTaps="handled"` so that the first
  tap closes the keyboard and the second activates the control, without swallowing the tap.
- Don't block scroll while the keyboard is open; allow scrolling.
- Dismiss: when dragging the scroll, when tapping outside (if not annoying) and with a
  "Done" button on numeric keyboards without return.
- Avoid `Keyboard.dismiss()` in `onChangeText` or on every tap: it's annoying and competes with
  the user's gesture.

## Focus and field chain

- Focus order = visual order; don't jump between fields or to hidden elements.
- Consecutive fields chained: `returnKeyType="next"` and in `onSubmitEditing`
  focus the next one with `ref`; the last one uses `"done"` and validates or closes.
- If a field is required and empty, don't advance with `next` without showing its
  error; focus stays on the invalid one.
- Don't auto-focus the first field just because the screen opened if the user
  may be reading; if the flow is immediate capture (search, OTP), focus
  intentionally.
- External keyboard: Tab/Shift+Tab, Enter activates, Escape closes overlays; visible
  focus uses the `focus` ring with ≥3:1.

## Keyboard in overlays

- **Sheet with a form:** the sheet rises with the keyboard and respects the bottom
  `safe area`; avoid `KeyboardAvoidingView` inside another `KeyboardAvoidingView`
  (double padding). Adjust detents or make the content scrollable.
- **Confirmation dialog:** no inputs; if one is needed, use a sheet/screen, not
  a dialog that ends up covered.
- **Search:** keyboard open on entry if it is the screen's focus; cancel
  must clear/close and return focus sensibly.
- **Fixed action bar** (e.g. "Save"): stick it to the keyboard with padding, don't
  let it float covered; also verify with large text.
- Don't nest unnecessary scrolls; if the sheet content is short, let the
  sheet grow.

## Accessibility and testing

- The visible label is kept; don't use the placeholder as the only label.
- Field errors announced to the reader in addition to color; `aria-describedby` or
  `accessibilityHint`/`AccessibilityInfo.announceForAccessibility` per platform.
- Test on a real device: iOS with emoji/autocorrect keyboard and Android with
  a multilanguage keyboard; with large text, one hand and external keyboard.
- Test opening/closing the keyboard several times and rotating/orienting if supported; the layout
  must not "jump" or lose the written value.
- Check that the primary button is still reachable with the keyboard open and that the
  last field can be seen and edited.

## What to avoid

- Fixing screen/list heights that break with the keyboard.
- Hiding the keyboard with `Keyboard.dismiss()` on the first error without showing the field.
- Indiscriminate `autoFocus` on every screen and on every re-render.
- Fields with the wrong `keyboardType` (email with numeric keyboard, phone with
  text) or automatic capitals on codes/URLs.
- Ignoring edge-to-edge on Android and leaving the button under the bar.
- Using the native keyboard as the only pre-explanation of a permission or of a
  sensitive field.

## Checklist

- [ ] Focused field visible with the keyboard open (iOS and Android).
- [ ] Correct `inputMode`/`keyboardType`/`returnKeyType` per field.
- [ ] Focus chain with `next`/`done`; focus is not lost when validating.
- [ ] Smooth scroll and dismiss; `keyboardShouldPersistTaps="handled"`.
- [ ] Sheet/form in overlay without double padding or covered button.
- [ ] Android edge-to-edge and safe areas resolved with the keyboard.
- [ ] Tested with large text, external keyboard and one hand.

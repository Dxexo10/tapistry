# iOS and Android platform

Native conventions are part of the feel: a user feels an app "is right" when it
respects their system's rules. Share most of the design and adapt only what the
system expects. Jakob's law (prefer the familiar) is detailed in
[`leyes-ux.md`](leyes-ux.md).

## Comparison table

| Aspect | iOS (HIG) | Android (Material 3) |
| --- | --- | --- |
| Font | System font | System font |
| Minimum target | 44 pt | 48 dp |
| Pressed state | Opacity/tone change; no ripple | Native ripple (`android_ripple`) + state |
| Back | Edge swipe + back button | Back button/gesture + predictive back |
| Transition | Lateral push/pop | Fade / shared axis |
| Header | Centered title or large title | Left-aligned title |
| Haptics | `UIImpactFeedbackGenerator`/selection/notification | `HapticFeedbackConstants`/vibration API |
| Bars | Safe area notch + home indicator (34 pt) | Edge-to-edge API 35+; system insets |
| Elevation | Subtle shadow | Dynamic tones/elevation; avoid imitating iOS shadows |
| Picker | Wheel/sheet | M3 bottom sheet / dialog |
| Surfaces | Light, thin separators | Tonal surfaces; subtle borders |

## iOS

- Respect the edge swipe-back; don't add overlays that block it.
- Large title on top-level screens if the product allows it; collapse on scroll.
- Sheet with detents (`medium`/`large`), visible grabber and swipe to close.
- Content under the home indicator with an inset; action bar over the safe area.
- Selection/text limits: use `selectable` intentionally, not by default.
- Discreet haptics; the iOS user expects physical trajectory and little noise.

## Android

- **Edge-to-edge** (API 35+): consume insets (`useSafeAreaInsets`) in bars and
  content; don't paint text under the status/navigation bar without padding.
- Ripple on touch surfaces: `Pressable.android_ripple` or Material `Button`;
  combine it with the scale press state if the project does, without duplicating
  noise.
- Predictive back/gesture: don't intercept `BackHandler` except for real
  confirmation; animate the exit if you can (predictive back).
- Material 3: tonal surfaces, consistent corners, Roboto typography; optional
  dynamic color only if the project asks for it.
- M3 bottom sheet for short tasks; M3 dialog for confirmation.
- The system navigation/gesture bar is respected with bottom padding.

## Shared code

- Use `Platform.select` **only** for real behavior differences (back, ripple,
  haptics, insets); not to create two apps with different skins.
- Shared tokens and visual system; platform variants only when the convention
  demands it.
- Detect the platform in `*.ios.tsx`/`*.android.tsx` files if the behavior
  diverges a lot; keep the component's common API.
- Fonts: use the system font; if the brand demands its own font, bundle it and
  test it with Dynamic Type and Android.

## Sizes and orientation

- Design first for 375–390 pt wide; verify 320 (minimum operable), 430 and, if
  applicable, tablet.
- Landscape only if the product supports it; if not, block/adjust intentionally.
- Test on small screens and with notch/islands (top safe areas).

## Keyboard and input

- iOS: `KeyboardAvoidingView` with `behavior="padding"`,
  `automaticallyAdjustKeyboardInsets` in ScrollView; the keyboard doesn't cover
  the active field.
- Android: native adjustment (`windowSoftInputMode="adjustResize"`) and
  edge-to-edge taken into account; test on both.
- Date/time picker: use the native one (wheel/calendar) or a consistent sheet.
- Share the right `inputMode`, `autoComplete` and `textContentType` per platform.

## Permissions

- Ask for permissions in context (camera when scanning, location when using the
  map), with a brief explanation before the system dialog.
- Handle denied/never ask: explain how to enable it in Settings and offer a
  fallback.
- Don't block the whole app because of an optional permission.

## Tablets, foldables and multiwindow

- **Breakpoints:** compact mobile 320–430; tablet 768+; large screens 1024+.
  The layout changes structure (more columns, panels), it doesn't just stretch.
- Use the **12-column grid** (`fundamentos-visuales.md`): on tablet split 6/6 or
  4/4/4, margins 24–32 and max width for text (680–720) and dashboard (≈1200).
- **Tablet:** consider a two-panel layout (list + detail) if the domain asks for
  it; if not, a centered column with wide margins.
- **Foldable/multiwindow:** listen to `useWindowDimensions` and resize without
  breaking; avoid assuming a fixed orientation; test folded/unfolded and
  split-screen.
- **Landscape:** if there is no specific design, keep the task usable and don't
  block orientation without reason; heights must not cut off content.
- **External keyboard/mouse:** visible focus, optional discreet hover, targets
  that remain touch-friendly; `Escape` closes overlays.
- On Android, edge-to-edge and bars still apply; on tablet check lateral insets
  (some devices use them for navigation).

## Checklist

- [ ] 44/48 target and native pressed feedback on each platform.
- [ ] System back/swipe works without unnecessary blocks.
- [ ] Correct insets/safe areas on both, including Android edge-to-edge.
- [ ] Haptics consistent with the platform.
- [ ] Keyboard doesn't cover fields on iOS or Android.
- [ ] Header/transitions respect native conventions.
- [ ] Permissions requested in context and with a fallback.

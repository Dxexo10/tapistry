# Mobile navigation

Structure, headers, transitions, insets and deep links. Use spacing and touch from
`tokens.md`/`tacto.md`. Familiar conventions and action order in
[`leyes-ux.md`](leyes-ux.md) (Jakob's law and serial position).

## Navigation structure

- **Tabs (3–5)** for the top level; **stack** inside each tab; **sheet/modal**
  for focused tasks.
- Never put secondary navigation in a drawer if it can live in tabs or settings.
- Every screen has a real route and an entry in navigation; no fictitious screens
  or simulated buttons.
- **Expo Router** (file/routes) or **React Navigation** (typed navigators):
  follow the one the project already has. Type the route params.
- Deep navigation state: keep each tab's state when switching; don't
  remount screens without a reason.
- Avoid unnecessary nested navigators that confuse back or duplicate headers.

Example structure with Expo Router:

```text
app/
├── _layout.tsx              providers + root stack
├── (tabs)/
│   ├── _layout.tsx          tab bar
│   ├── index.tsx            home
│   ├── projects.tsx
│   └── settings.tsx
├── projects/
│   └── [id].tsx             detail in stack
└── modal/
    └── filters.tsx          sheet/modal
```

## Headers

- Use the native header by default (respects back swipe and conventions); avoid
  reinventing it unless the brand justifies it.
- iOS: centered title or large title if appropriate; primary action on the right;
  back with chevron and swipe from the edge.
- Android: left-aligned title; system back; actions on the right.
- Header actions use `IconButton` with `accessibilityLabel`.
- Long titles: truncation with ellipsis; don't shrink the font so they fit.
- Insets: the header respects the status bar/notch; on Android edge-to-edge compute
  the top padding with `useSafeAreaInsets`.
- If there is a search or filters, don't stack them in the header: use a bar below or a sheet.

## Transitions and gestures

- Native transition by default (push/pop on iOS, fade/shared axis on Android).
- Don't customize the transition in a way that breaks swipe-back or predictive back.
- Sheet for short tasks; full-screen modal for deep flows with a route.
- Standard `animation` 250–300 ms; don't use long entry animations on every push.
- Reduced motion: navigation can still use the system transition; don't
  add parallax or other choreography.
- **Web / Expo web only:** a thin 3 px top progress bar may indicate route
  navigation. Show it only when loading is real (no fake progress), inset 2 px from
  the screen edges, complete on load, and hide it under reduced motion; it never
  replaces the screen's loading, empty or error states.

## Insets and bars

- Use `SafeAreaProvider` + `useSafeAreaInsets` (or `SafeAreaView` from the project's
  library); don't use fixed magic values.
- Bottom: fixed action bar above the home indicator (34 pt iOS /
  gesture bar Android); scroll must be able to see the last element (bottom
  padding equal to the bar + inset).
- Top: header/status bar; avoid overlaps with sticky content.
- Keyboard: `KeyboardAvoidingView` (iOS `padding`, Android `height`/native adjustment) or
  `automaticallyAdjustKeyboardInsets` in ScrollView; the active field must never
  be covered by the keyboard. Full matrix and field focus in
  [`teclado-y-formularios.md`](teclado-y-formularios.md).
- On Android edge-to-edge (API 35+): configure `edgeToEdgeEnabled` and consume insets
  in the bars; don't paint content under the navigation bar without padding.

## Back and exit

- **iOS:** swipe from the left edge and back button; don't intercept except for
  unsaved changes protection (confirmation) with `usePreventRemove`/guard.
- **Android:** back button/gesture and predictive back; `BackHandler` only for
  confirmations or real cleanup; never to block exit without a reason.
- On return, preserve scroll and filters; don't reload if the data is still fresh.
- Details on guards, back stack and restoration are in
  [`enrutado-deep-links.md`](enrutado-deep-links.md).

## Deep links

- Define a scheme/universal URL and typed routes (`/projects/[id]`).
- Validate the destination: if session or permission is missing, redirect with context, not to a
  blank screen.
- If the link opens a deep screen, build a coherent back stack (e.g.
  tab → list → detail) so that back doesn't close the app abruptly.
- Test on iOS/Android with a full deep link; document the scheme in the project.
- Configuration of `scheme`, universal links/App Links, cold start, guards and
  param validation: [`enrutado-deep-links.md`](enrutado-deep-links.md).

## Mobile screen shell

- **Fixed bars:** header and tab bar/action bar remain fixed; the content
  scrolls underneath with bottom `padding` equal to the bar + inset and top
  `padding` for the header/status bar. The last element must be fully visible
  at the end of the scroll.
- **Bottom fade:** if content passes under a fixed bar and gets cut off
  abruptly, add a short gradient (24–48 pt) from the background/surface color to
  transparent between the content and the bar; `pointerEvents="none"` and without blocking
  scroll. Don't use it as decoration on screens without content under a bar.
- **Sticky header:** solid background or gradient of the same token as the screen, respects
  the top inset and doesn't cover focus; when collapsing a large title use the native
  transition, not your own choreography. Actions remain accessible and 44/48.
- **Fixed bottom bar:** tab bar with 3–5 tabs and a clear active state; it doesn't float without
  insets nor hide on scroll at the root level (only in deep content and
  returning when scrolling up, per `patrones-interaccion.md`).
- **With a dark/translucent bar:** check contrast of icons and text over the
  content it overlaps; if contrast depends on the content, use an opaque
  surface or a transition scrim.

## Navigation to a subpage

- Entry with direction (native slide/push) and **scrim/overlay** over the previous
  screen (≤30 % opacity) if it remains behind; the background becomes inert and focus goes to
  the new screen/chrome.
- The **back button** lives in the header and has a full 44/48 touch area; don't
  make the user aim only at the arrow. `Escape`/system back return.
- The subpage has a title and a real route (see `enrutado-de-deep-links.md`), and the
  back stack must reflect the hierarchy (dashboard → subpage) so that going back doesn't
  close the app.
- Standard 250–300 ms animation; reduced motion → fade 120 ms or instant.
  Avoid entry animations that delay `onPress` or block the back gesture.
- If the flow is modal (short task), use `Sheet`/native modal and don't stack scrims;
  a single active overlay at a time.
- Don't copy foreign brand transitions: use the platform convention and the
  system direction.

## Navigation accessibility

- Announce the screen change (`AccessibilityInfo.announceForAccessibility` or
  framework equivalent) and move focus to the title if the reader doesn't do it.
- Tabs: `accessibilityRole="tab"` and `selected` state; the container is a tablist if
  applicable.
- Back header with label "Back"; actions with the action name.
- Avoid gestures without an alternative; every navigation gesture has a route/button.
- Logical and visible focus order with an external keyboard; `Escape` closes sheets.

## Checklist

- [ ] Tabs 3–5, stack per tab, sheet for short tasks.
- [ ] Real, typed routes with a tested deep link.
- [ ] System back/swipe working; unsaved changes protected.
- [ ] Top/bottom safe areas and keyboard resolved.
- [ ] Native header and accessible actions.
- [ ] State and scroll of each tab preserved when switching.
- [ ] Fixed bars with correct scroll padding; bottom fade only when there is
      content under the bar and without blocking touches.
- [ ] Subpage with coherent scrim/back stack and back with a 44/48 touch area.

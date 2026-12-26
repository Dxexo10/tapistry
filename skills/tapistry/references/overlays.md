# Overlays and layers

An overlay is anything that sits on top of the screen: sheet, dialog, action
sheet, native alert, snackbar/toast, tooltip, contextual menu, keyboard, FAB and
tab bar. Each layer has a responsibility and an order; if they compete, focus,
back and screen reader reading break.

## Container choice

| Need | Container | Notes |
| --- | --- | --- |
| Short, contextual task with a form | `Bottom sheet` | Detents, handle, drag + close button; `accessibilityViewIsModal` |
| Critical/destructive confirmation | `Dialog` | Title, explanation, cancel + destructive; no forms |
| Choose between 2–5 short actions | `ActionSheet`/native menu | Confirm destructive actions if needed |
| Informative/success notice | `Snackbar`/`Toast` | One at a time, auto-dismiss ~4 s, optional "Undo" |
| Brief contextual help | `Tooltip` | Tap/long press, one at a time, not for actions |
| Blocking system notice | Native `Alert` | Only if the system requires it or the product is purely native |
| Deep task with a route | Screen/full-screen modal | Own route, back stack and deep link |

- By default: sheet for short tasks and dialog for confirmations; don't use
  dialog as the first option for forms or sheets for critical confirmations.
- Follow the platform convention (M3/hig sheet, native alert) when the product
  calls for it; don't mix two overlay styles in the same app.
- One overlay at a time except snackbar/tooltip; if a sheet is already open, don't open
  another on top without explicitly closing the previous one.

## Layer order (z-index)

- Define a single scale in the project (e.g. `base 0` → `tabbar 5` → `scrim 10`
  → `sheet 11` → `dialog 12` → `snackbar 13` → `tooltip 14`).
- The **snackbar** goes above sheet/dialog and below keyboard/system alert;
  place it above the bottom safe area and above tab bar/FAB.
- The **keyboard** always wins: a field or button covered by the keyboard is fixed with
  layout/scroll, not by raising z-index.
- **FAB** doesn't cover the last item in the list, the tab bar or the snackbar; reposition
  or hide it during actions.
- Avoid stray `zIndex` per screen; use system tokens/constants.

## Focus, background and interaction

- When opening a sheet/dialog: block the background (`inert`, `pointerEvents="none"` or scrim
  capturing touch), focus the first control/title and trap Tab on an external
  keyboard; on iOS `accessibilityViewIsModal`, on Android focus the first element.
- When closing: return focus to the trigger and release the background; `Escape` closes,
  system back closes, scrim closes if there are no unsaved changes.
- If the overlay has a form with changes, closing asks for confirmation
  (`formularios.md`).
- Don't use a native `Modal` inside another `Modal` without checking the behavior on
  iOS/Android; prefer a single portal/root and a single open-overlay state.
- The scrim must not block the reader from the content the overlay explains; keep
  the background inert but accessible when closing.

## Notice queue and lifecycle

- **Snackbar/Toast:** one visible at a time; FIFO queue if several arrive, or discard
  the obsolete ones. Don't show a snackbar for every successful mutation if the change is already
  obvious.
- Clear "Undo" action, with `light` haptic and visual confirmation; undoing
  restores the state and announces "restored".
- **Persistent** for recoverable errors (until dismissed or retried);
  auto-dismiss ~4 s for informative ones.
- Announce the message with `AccessibilityInfo.announceForAccessibility`/live region;
  don't move focus to the snackbar unless it's a critical decision.
- Hide the snackbar when navigating to another screen if it no longer applies, or keep it if it is
  global and doesn't cover actions.

## Animation and touch

- Sheet entry/exit: system spring (`motion.sheet`), drag with
  physics and threshold; reduced motion → fade 120 ms or instant.
- Dialog: contained fade/scale ≤3 %; no long bounces.
- Snackbar: enters from the bottom in 180 ms; doesn't block background touches.
- `Escape`/back with exit animation and state cleanup; don't leave "ghost"
  overlays in the tree.

## Testing and checklist

- [ ] Container chosen per the table; no dialog for forms or sheet for
      critical confirmations.
- [ ] Single z-index scale; snackbar above sheet/dialog, below keyboard/alert.
- [ ] Inert background, trapped focus, focus returned on closing; `Escape`/back close.
- [ ] One overlay at a time; overlay state in a single place.
- [ ] Snackbar: queue, auto-dismiss/persistent, Undo action and accessible announcement.
- [ ] Draggable sheet with detents and reduced motion; no long bounces.
- [ ] Tested with keyboard, large text, reader and on both platforms.

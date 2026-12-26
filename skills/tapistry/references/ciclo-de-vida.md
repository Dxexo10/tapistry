# App lifecycle

A mobile app doesn't live in a single state: it moves in and out of the
foreground, gets interrupted, rotates, receives links, and sometimes the system
kills it silently. Design to resume without losing work and without consuming more
than necessary.

## Foreground states

- `AppState` (`active` / `background` / `inactive` on iOS) and
  `Appearance`/`useColorScheme`, `Dimensions`/`useWindowDimensions`, orientation
  and low power mode if applicable.
- **On returning to `active`:** refresh only what expires (stale query), reconnect
  sockets/queue, resume timers and revalidate the session if applicable; don't
  rebuild the screen from scratch or reload everything by default.
- **On going to `background`/`inactive`:** pause timers/animations/audio, save
  drafts, record the exit moment and cover sensitive content if the product
  requires it (app switcher).
- Avoid duplicated subscriptions when returning from background: one listener per
  lifecycle, not one per re-render.
- Don't leave polling active in the background or requests that make no sense
  without a visible screen; if the domain requires background work, use the
  allowed APIs and document the system policy.

## Startup (cold vs warm)

- **Cold start:** splash → minimal hydration (session, tokens, storage) → first
  useful frame; no heavy SDKs or artificial waits on the critical path.
- **Warm start:** if the system restores state, hydrate it without duplicating
  stacks or firing the same query twice.
- Pending deep link or push on startup: store it, hydrate the session and **then**
  navigate; don't lose the destination while auth is still being checked.
- If the system kills the app in the background, don't assume there was state in
  memory; persist what the user must not lose and offer recovery.
- Splash consistent with the theme (see `tema-y-sistema.md`) and
  `preventAutoHideAsync` until the first useful frame.

## Interruptions and system changes

- Calls, notifications, Control Center, audio or permission changes can leave the
  app `inactive`/background on iOS; resume without assuming there was an `unmount`.
- Rotation/folding/multiwindow (`useWindowDimensions`): recalculate the layout
  without losing state or half-written fields.
- Keyboard open when returning from background: don't force focus unless the user
  asks for it; keep the form content.
- Live theme/reduced motion/large text change: re-render with updated tokens and
  measurements without remounting the screen.
- Low battery / power saving: avoid heavy animations or aggressive polling if the
  system limits them.

## Errors and observability

- `ErrorBoundary` per route group/screen with recovery UI (retry, go back home) and
  not a blank screen.
- Crash reporting/analytics configured with context (screen, action) and no PII or
  tokens; respect opt-out/consent.
- Log relevant interruptions without noise (not every `AppState` in prod debug).
- A network failure must not look like a crash; a crash must not be lost silently.
- Clean up listeners/timers/subscriptions on `unmount`/`beforeRemove` so fast
  transitions don't leave leaks.

## Tests

- Toggle app → background → active in the middle of: a form, a list, a swipe, a
  sheet, video/audio, an open keyboard and detail navigation.
- Kill the app from the app switcher and reopen it: check session/draft
  restoration.
- Test deep link/push with the app closed, in background and in foreground.
- Rotate/fold and change theme/large text during the task.
- Watch memory and listeners after 10–20 entry/exit cycles.

## Checklist

- [ ] Refresh on returning to the foreground only what expires; no full reload.
- [ ] Pause timers/audio/animations and save the draft on exit.
- [ ] Cold start with splash/theme/hydration and no heavy SDKs.
- [ ] Pending deep link/push navigates **after** hydrating the session.
- [ ] Interruptions, rotation/folding and theme/text changes don't break the task.
- [ ] `ErrorBoundary` and crash reporting with no PII; listeners cleaned up.
- [ ] Tested killing/relaunching the app and with deep links in all three states.

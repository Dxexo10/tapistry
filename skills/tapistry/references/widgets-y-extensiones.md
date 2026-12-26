# Widgets, Live Activities, and extensions

System extensions take the app out of its window: home screen widgets,
live activities, shortcuts, menus, and share sheets. They are powerful because they
reduce steps, and expensive because they live on system budgets, permissions, and
their own entitlements. Add them only if the task genuinely gains.

## When to add an extension

- **Widget:** data or an action the user wants to see without opening the app (next
  event, balance, habit progress, "new entry"). Not for advertising or a
  widget that only opens the app.
- **Live Activity / Dynamic Island (iOS):** processes with a visible start-end
  (delivery, trip, timer, match). Not for persistent notifications with no
  real event.
- **App Shortcuts / Quick Actions:** repeated actions launched from the
  icon/assistant; 2–4 shortcuts, with a validated deep link.
- **Share Extension:** receive content from other apps (text/url/screen);
  one clear action and feedback before closing.
- **App Intents/Android Widgets:** integrate with the system (Glance/App Widgets) if
  the product asks for it and there is real maintenance.

## Architecture and data

- Extensions do not share memory with the app: sync through **App Groups**
  (iOS) / shared files or DataStore (Android) or via the backend; define a
  schema/versioning for shared data.
- Store only the minimum and no unnecessary secrets/PII; the extension reads from a
  snapshot, it does not scrape/long-poll.
- Separate the snapshot logic into shared code (`domain`/`data`) and test
  it outside the UI. The widget is not a mini-app with arbitrary network access.
- The widget and the extension read/write the same store with locks or a queue; watch
  race conditions and stale data (show "updated … ago").
- Deep link from the widget/shortcut to the exact screen using the route validator
  (`enrutado-deep-links.md`); if the session is missing, redirect to login and resume.
- Extensions may have their own bundle id/entitlements/provisioning: document
  credentials and add them to EAS profiles (`build-y-release.md`).

## Budgets and system

- **iOS widgets:** refreshes are limited (timeline); plan updates
  with `TimelineReloadPolicy`/timeline entries and request a reload from the app when
  the data changes. Do not simulate real time in a widget.
- **Android widgets:** respect `updatePeriodMillis`/WorkManager and battery
  saving; avoid polling; widgets responsive to sizes; use Glance if the project
  is on Compose.
- **Live Activities:** limited duration and budget; update only with real
  changes; close/finalize when finished; do not use them for endless
  notifications.
- **Shortcuts/menus:** 2–4 actions, short labels, accessible targets; do not duplicate
  the whole app menu.
- **Share Extension:** minimal UI, do not block the system; handle cancel and errors;
  validate received data (treat it as untrusted external input).
- Respect theme (light/dark), large text, and reduced motion in the extension;
  widgets do not loop animations.

## Privacy, permissions, and security

- Extensions must not expose sensitive data on the home/lock screen
  without user control; allow hiding details ("Widget privacy").
- Do not ask for new permissions in the extension without context; if it needs location/
  camera, use the main app or explain and request it in a clear flow.
- Validate all share sheet/intent input; do not execute URLs or commands.
- Do not store tokens in the shared store; if the extension needs auth, use a
  token with a minimal scope (or share only derived data).
- Review that the extension does not leak logs/PII to the extension process's crash reports.

## Testing and checklist

- [ ] The extension justifies the task (does not just open the app); 2–4 shortcuts if short.
- [ ] Shared snapshot/data versioned by App Group/store; logic tested.
- [ ] Deep link/shortcut validates route and session; coherent back stack on open.
- [ ] Refresh budget respected (iOS timeline, Android WorkManager/period,
      Live Activity finalized).
- [ ] Light/dark theme, large text, reduced motion, and RTL in the widget/extension.
- [ ] Privacy on the lock screen; no secrets/PII in the shared store.
- [ ] Permissions/entitlements/provisioning documented and in EAS.
- [ ] Tested on a real device and store builds; empty/error/stale states.
- [ ] The share intent validates external input; cancel does not break the app.

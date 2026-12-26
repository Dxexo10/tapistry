# Notifications and permissions

Asking for permissions is a design decision: if it comes at the wrong moment, the
user denies it and loses trust. Notifications, if they exist, must be few, useful
and respectful of the system.

## System permissions

- **In context:** request camera when scanning, location when opening the map,
  notifications when the user enables a reminder, contacts when inviting. Never on
  app open without explaining first.
- **Pre-permission:** a brief sheet/screen explains the benefit and the action; the
  system dialog is requested after the user confirms.
- **States:** `notDetermined`, `granted`, `denied`, `blocked` (don't ask again). In
  denied/blocked: explain what's missing, offer a fallback and a link to Settings
  (`Linking.openSettings()`), with a clear button.
- **Functional fallback:** the task must not die because of an optional permission
  (e.g. choosing a photo from the gallery if the camera is denied).
- Don't block onboarding by demanding permissions; ask for them when they add real
  value.
- A11y and copy: short title, cause, action; 44/48 targets; don't use the system
  dialog as the only explanation.

## Local and push notifications

- **Local:** reminders, events, timers scheduled with the project's API
  (expo-notifications or equivalent); cancel obsolete ones and don't duplicate.
- **Push:** register the token lazily (after explaining the value), handle
  foreground, background and cold start; if the app is open, show in-app or a
  discreet banner without double sound.
- **On tap:** validate the payload, navigate with a safe deep link to the right
  route and build a coherent back stack; don't open screens without a session or
  permission.
- **Content:** short title, specific body, real and current data; group related
  notifications; never send secrets, tokens or PII in the payload.
- **Badges:** reflect the real state; they aren't inflated artificially.
- **Preferences:** allow granularity (per category) and respect the system
  setting; don't ask again after a rejection. An in-app notification center is the
  fallback when the permission is denied.
- **Frequency:** every notification must be actionable or informative; avoid
  generic reminders that train the user to ignore them.

## Implementation (Expo / native APIs)

- **Android channels:** create one channel per category (importance, sound,
  vibration and light) before requesting the permission; the user can disable a
  channel and the app must reflect that. Use high `importance` only for alerts that
  deserve it; reminders/noise go to low importance. `POST_NOTIFICATIONS` (API 33+)
  is requested in context.
- **iOS categories/actions:** define `UNNotificationCategory` with actions ("Mark",
  "Snooze") and background handling; don't add actions that don't work without
  opening the app. Provisional permissions (`provisional`) are a low-friction
  alternative if the product justifies it; don't use them for marketing.
- **Foreground handler:** `setNotificationHandler` with consistent
  `shouldShowBanner`/`shouldPlaySound`/`shouldSetBadge`; if the app is open, avoid a
  double alert (system banner + in-app). Don't show a local notification for every
  event if there's already visible UI.
- **Token lifecycle:** register device and token after explaining the value;
  listen to token changes (`addPushTokenListener`/equivalent) and forward it to the
  backend; associate the token with the session and unregister/revoke it on
  logout. Never hardcode tokens or log them; don't send the token to the backend
  without authentication.
- **Payload and deep link:** validate the payload against a schema (type, id,
  version, maximum size) and map it to a whitelisted route; don't navigate to
  arbitrary URLs. A payload can arrive from cold start, background or foreground:
  hydrate the session before navigating and build a coherent back stack (see
  `enrutado-deep-links.md`).
- **Badges:** `setBadgeCountAsync` with the real unread count; clear it when opening
  the corresponding section; don't inflate the number. On Android the badge depends
  on the launcher; don't promise an exact dot.
- **Preferences and quiet hours:** store preferences per category and, if
  applicable, a silence window; respect the system setting and don't ask again
  after a rejection. An in-app notification center is the fallback and the visible
  source of truth.
- **Local scheduling:** cancel obsolete notifications when the reminder is
  changed/deleted; avoid duplicates from rescheduling and validate
  timezone/date.
- **EAS/Expo:** configure `expo-notifications` (plugin, APNs/FCM credentials) in
  the project; in Expo Go native/push notifications have limitations — use a
  development build to test real push.
- **Tests:** grant/deny/block the permission, disabled channels, rotated token,
  cold start/background/foreground, badge, iOS actions and validated deep link.
  Verify content without PII in the payload and on the lock screen.

## Recommendations and what to avoid

- Don't ask for notifications on startup or after the first tap.
- Don't fire marketing push by default without explicit opt-in.
- Don't use the notification as the only channel for a critical error or financial
  data; it must exist in the app.
- Don't call `requestPermissionsAsync` in a loop; resolve the state with a settings
  screen when it is blocked.

## Testing

- Simulator/emulator: test granted, denied and blocked permissions; restart the
  app between states.
- Push on a real device with the provider tools (APNs/FCM) or the Expo testing
  service.
- Verify cold start, foreground and tap with a deep link.
- A11y: notifications with VoiceOver/TalkBack; don't rely on color/sound alone.

## Checklist

- [ ] Permissions requested in context, with a pre-explanation and fallback.
- [ ] Denied/blocked states with an explanation and access to Settings.
- [ ] Lazy push, secure token and content without PII.
- [ ] Tap with validated deep link and a coherent back stack.
- [ ] Per-category preferences; no spam; faithful badge.
- [ ] Tested on cold start, background and foreground; screen readers and large
      text.

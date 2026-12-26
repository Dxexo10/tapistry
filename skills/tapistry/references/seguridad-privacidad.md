# Mobile security and privacy

The device gets lost, shared, and inspected. Security is part of the
experience: sessions that behave well, sensitive data protected, and permissions
that make sense. Design with data minimization by default.

## Storage

- Tokens, passwords, keys, and secrets in `expo-secure-store` / Keychain /
  Keystore; never in AsyncStorage, logs, persisted global state, or analytics.
- Non-sensitive preferences and cache in MMKV/AsyncStorage; if you store sensitive data
  in cache, encrypt it or avoid caching it.
- Short-lived access tokens, rotating refresh if the API allows it; clear everything on
  logout.
- Do not write PII or tokens to `console.log`, crash reports, or recordings.

## Deep links and universal links

- Validate the route against an allowlist; never navigate to arbitrary URLs.
- Verify auth/permission before opening a deep screen; if missing, redirect
  with context (login → destination) without opening content.
- Validate parameters (id, format) before using them; never pass them to queries without
  sanitizing.
- Universal links/App Links require domain verification; document
  the scheme and do not accept third-party domains.
- Treat every deep link as untrusted input, even if it arrives via a notification.

## Authentication and biometrics

- Optional biometrics with a passcode fallback (`expo-local-authentication` or
  equivalent); do not use it as the only barrier for critical data.
- Lock the app or cover sensitive content when moving to the background (app switcher)
  if the product requires it; ask for biometrics again on resume.
- Re-authenticate before destructive actions or exporting sensitive data.
- Log out on inactivity if the domain requires it; show the remaining time
  accessibly.

## Secure storage in depth

- **iOS Keychain:** use the accessibility class `kSecAttrAccessibleWhenUnlockedThisDeviceOnly`
  (or the `expo-secure-store` equivalent) for tokens; avoid `Always` and iCloud
  synchronization if it is not necessary. Decide whether the data must be invalidated when
  biometrics change/keys rotate.
- **Android Keystore:** use Android Keystore (EncryptedSharedPreferences/Keystore via
  SecureStore); avoid automatic backups of the container (`android:allowBackup` and
  exclusion rules) and verify `fullBackupContent`/`dataExtractionRules`.
- Exclude sensitive files from iOS backups (`NSURLIsExcludedFromBackupKey` or
  store them in `Library/Caches`/Keychain without backup) and from Google Backup.
- Encrypt caches with sensitive data (SQLCipher/encrypted MMKV/encrypted files) or do not
  persist them; cosmetic preferences may stay in clear text.
- Refresh tokens: rotation, reuse detection, revocation on logout/account
  deletion; never in AsyncStorage or logs. See `auth-y-sesion.md`.
- Third-party API keys on the client are public by nature; restrict them
  by platform/domain (API key restrictions) and do not use them as secrets.
- Clear storage on logout and on account deletion; verify that the
  user can delete their data.

## Network and transport

- HTTPS mandatory; on iOS configure ATS (no arbitrary exceptions) and on
  Android `networkSecurityConfig` without `cleartextTrafficPermitted=true` for
  production domains.
- **Certificate pinning:** apply it only if you have rotation discipline (backup
  pins and an update plan); an expired pin leaves the app with no server. If
  you cannot maintain it, use standard TLS and validate responses; do not "fix"
  TLS errors with global exceptions.
- Validate the host and scheme before opening URLs/WebViews; do not follow redirects to
  third-party domains without confirmation.
- Reject invalid-certificate responses and show an error with retry; do not
  hide the failure with fake data.
- Do not send PII/tokens in query strings (logs/proxies); use headers/body and
  clean network logs.
- Consider App Attest/Play Integrity (or equivalent) only as an additional signal;
  not as the only barrier, and not to block legitimate users without investigation.

## Integrity and environments

- Root/jailbreak detection is optional and easy to fake; if you use it, let it be an
  informed risk or a feature that degrades gracefully, never a primary security
  barrier or a crash.
- Separate dev/staging/prod builds: debug flags, verbose logs, test screens, and
  test certificates must not exist in production.
- Review third-party dependencies/SDKs: what data they send, consent, and
  updates; an analytics/crash SDK cannot bypass the policy.
- Sign builds with secure credentials (see `build-y-release.md`); do not use
  development keystores for stores.

## On-screen content and clipboard

- For sensitive data, prevent screenshots if the project allows it (`FLAG_SECURE` on
  Android; detection/overlay on iOS); announce it if it changes the experience.
  Android example (in your native activity/config plugin):
  `window.addFlags(WindowManager.LayoutParams.FLAG_SECURE)`.
- **App switcher:** cover/blur sensitive content when going to background
  (`AppState` → overlay/blur or `blurView`). Do not leave a thumbnail screenshot of
  private data.
- Do not copy sensitive data to the clipboard automatically; if you offer
  "Copy", make it an explicit action with feedback. On modern iOS/Android,
  the clipboard may notify the user/other apps; avoid silent writes.
- Disable autocorrect/clipboard prediction on secret/code fields
  (`autoCorrect={false}`, appropriate `autoComplete`, non-misleading `textContentType`) and
  avoid third-party keyboards for passwords if the product requires it.
- Video/audio/notification captures: consider whether they will reveal data on the
  lock screen; show neutral content by default.

## WebViews and embedded content

- If the project uses a WebView: allow only allowlisted origins, no arbitrary remote
  JavaScript, no `file://`/local file access, no unnecessary JS-native
  bridges; validate/limit bridge messages with types and an allowlist.
- Do not inject unsanitized remote HTML/scripts; treat remote TextView/HTML as
  text, not as code.
- The WebView must respect authentication and not share cookies/sessions with
  third-party domains; clear cache/cookies on logout if applicable.
- Test that a malicious link/redirect cannot escape the allowed domain.

## Privacy, stores, and consent

- **iOS Privacy Manifest (`PrivacyInfo.xcprivacy`):** declare data collection, required-reason
  APIs, and third-party SDKs; keep it up to date (see `build-y-release.md`).
- **Android Data Safety:** declare collected/shared data, encryption, and the
  deletion policy; it must match the real app and SDKs.
- **ATT:** request tracking transparency only after explaining the value; no tracking if the
  user declines; do not use advertising identifiers for anything else.
- GDPR/regional consent: non-essential SDKs wait for consent; store and
  honor changes; the app works without them.
- **Right to erasure/export:** support account/data deletion and export
  when the product allows it; explain what is kept for legal obligation.
- Log/crash scrubbing: no tokens, PII, or bodies; review analytics breadcrumbs and
  error messages sent.
- Document the inventory of data that leaves the device and review third-party
  SDKs when updating them; audit your providers' policy changes.

## Consent and data

- Collect only the minimum necessary; if you do not use it, do not ask for it.
- Location permissions with granularity (while in use / always) and explanation;
  use approximate location if it is enough.
- Analytics and crash: anonymize, respect opt-out, and do not send stable
  identifiers for unnecessary purposes (see `analytics-y-observabilidad.md`).
- Document in the project README/privacy what data leaves the device.

## Checklist

- [ ] Secrets in Keychain/Keystore with proper accessibility and no backup; nothing
      sensitive in logs/analytics.
- [ ] Deep links validated against a whitelist and auth; external URLs validated.
- [ ] Optional biometrics with a fallback; app switcher lock if applicable.
- [ ] HTTPS/ATS/network config; certificate pinning only with planned rotation.
- [ ] Sensitive caches encrypted or not persisted; rotating token refresh.
- [ ] Screenshots/clipboard/keyboard protected where the domain requires it.
- [ ] WebViews with allowlisted origins, no unnecessary shell/bridge.
- [ ] Privacy Manifest / Data Safety / ATT / consent up to date and coherent.
- [ ] Minimal, contextualized permissions; operable account deletion and export.
- [ ] Root/jailbreak/App Attest only as an additional signal, not the sole barrier.

## Privacy note

Avoid dark patterns (convoluted subscriptions, misleading permissions, pre-checked
checkboxes). Trust is part of the design: the user must be able to delete their
account/data and export what they produced when the product allows it.

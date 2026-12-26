# Mobile authentication and session

A mobile session is used one-handed, gets interrupted, reauthenticates with
biometrics, and shares the device. The goal is to sign in fast, always know
whether there is a session, and sign out without leaving a trace. The storage and
biometrics baseline is in [`seguridad-privacidad.md`](seguridad-privacidad.md).

## Session states

- Explicit model: `checking | signedOut | signedIn | refreshing | expired`.
  The UI decides based on the state, not on scattered flags.
- On startup, hydrate the session from SecureStore before rendering protected
  screens; splash/skeleton while `checking`.
- Expiration: if refresh fails or the token expires, move to `signedOut` and
  redirect to login with context (`returnTo`) without losing draft data.
- A single source of truth for the session (provider/hook `useSession`); screens
  don't read tokens or call SecureStore directly.

## Login and sign-up

- Email/phone + password, OTP, passkeys or SSO depending on the product; don't add
  methods the backend doesn't support.
- Fields with the right `autoComplete`/`textContentType` (`emailAddress`,
  `username`, `password`, `newPassword`), password manager and **passkeys**
  (iOS/Android Credential Manager) if the backend allows it.
- **OTP:** `oneTimeCode`/`one-time-code`, SMS autofill, resend with a visible
  cooldown, expire and explain; allow pasting. Don't show the code in logs.
- Biometrics (`expo-local-authentication` or equivalent) as an unlock for an
  existing session or a login shortcut, always with a passcode/password fallback;
  never as the only barrier for critical data.
- Credential errors: clear, generic message (don't reveal whether the email
  exists), keep the email, clear the password, focus the field. Lockout/rate limit
  with the remaining time accessible (no surprise captcha without explanation).
- MFA: clear step, resend, "use another method"; don't lose the task context.

## Session lifecycle

- Rotating **refresh tokens** if the API allows it; serialize the refresh (single
  flight) and retry once the request that failed with 401. Don't retry in a loop.
- Store tokens in `expo-secure-store`/Keychain/Keystore; never in AsyncStorage,
  logs or persisted global state.
- On sign-out: clear tokens, query cache, in-memory state, sensitive clipboard and
  notifications if applicable; return to login and reset the stack.
- Idle timeout if the domain requires it: warn beforehand with accessible
  remaining time and let the user extend; don't kick the user out without warning
  in the middle of a form.
- **Account deletion:** reachable from settings, with confirmation and an
  explanation of what is deleted/kept; honor the privacy commitment.
- App switcher: if the product requires it, cover/blur sensitive content and
  reauthenticate on resume (see `seguridad-privacidad.md`).

## Login from deep links, push and SSO

- If a push/deep link requires a session, store the destination and redirect to
  login; after authenticating, continue to the destination with a coherent back
  stack.
- Magic links/auth codes: single use, expiration, server-side validation, never in
  the URL with long-lived secrets.
- Passkeys/WebAuthn or native OAuth: use the system flow
  (ASWebAuthenticationSession / Custom Tabs/AppAuth if applicable) and validate the
  `redirect_uri`; sign out and remove the provider credentials when the user asks.

## UX and errors

- Visible progress in login/sign-up; block double submission and keep the button
  width stable.
- Don't use a snackbar for field errors; the error goes next to the field and is
  announced.
- If the server is down, explain and let the user retry; don't erase credentials
  because of a network error.
- Auth screens with a single focus, sober copy and a clear exit ("Use another
  account").
- Never ask for more data than needed during sign-up; don't block exploration if
  the product allows guests.

## Accessibility and tests

- Visible labels, autofill, screen reader, focus on the first error, correct
  keyboard and large text.
- Test: correct/incorrect login, no network, failed refresh, session expired
  mid-action, logout, account deletion, deep link to a protected route and return.
- Test biometrics granted/denied/blocked and passcode fallback.
- Check that switching apps/reopening keeps or restores the session as the
  mini-brief requires.

## Checklist

- [ ] Explicit session state and a single provider; splash while `checking`.
- [ ] Tokens in SecureStore and serialized/rotating refresh; cleanup on logout.
- [ ] Login/sign-up with autofill, OTP/passkeys/biometrics per product and fallback.
- [ ] Clear credential errors, with focus and no information leaks.
- [ ] Deep links/push to a protected route redirect and then resume the destination.
- [ ] Idle timeout warned and account deletion available.
- [ ] Tested offline, with expiration, biometrics and screen reader.

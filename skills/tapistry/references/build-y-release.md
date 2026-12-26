# Build, release and stores

Building the screen is half the work; publishing without breaking the app is the other half. Define
environments, versioning, credentials and update policies before the first
release, and automate what is repeatable. The performance baseline is in
`rendimiento.md`; permissions in `permisos-y-capacidades.md`.

## Configuration and environments

- Use `app.config.ts` (not just `app.json`) and define one environment per profile
  (`development`, `preview`, `production`): bundle id/applicationId, name, scheme,
  API URLs, deep links and flags.
- API keys and secrets that cannot live on the client live in the backend;
  public Expo variables are injected at build time and are **not** secrets.
  Store build secrets in EAS Secrets/CI vault, not in the repo.
- Versioning: visible `version` (semver) + `ios.buildNumber`/`android.versionCode`
  incremented per build; configure `runtimeVersion`/compatibility policy
  if you use OTA updates.
- Pin the Expo SDK/RN version and check `expo doctor`/`npx expo install --check`;
  do not upgrade the SDK and publish in the same change without testing.
- Credentials: EAS handles certificates/provisioning and keystore; if they are manual,
  document where they live and rotate when due. Never commit `.p12`/`.jks` to the repo.

## EAS Build and Submit

- Typical EAS profiles: `development` (development client), `preview` (internal
  distribution/TestFlight/Internal track), `production` (stores). One profile, one
  EAS Update channel.
- `eas build` reproducible locally/CI; clear the cache if a build fails due to deps and
  record failure logs.
- `eas submit` to App Store Connect/Play Console; use internal testing/staged rollout
  before 100%; test the exact binary you upload (not just dev/preview).
- Signing and credentials: verify expiration and profiles; leave instructions to
  rotate and recover.
- Connect the build to CI (tag/branch) and keep the artifact/link; avoid manual
  builds without traceability.

## EAS Update / OTA

- Only update JS and assets compatible with the native binary; if you change
  native modules/native dependencies, you need a new build.
- Version it per channel (`production`, `staging`), test in staging with the same
  `runtimeVersion` and promote; document how to **roll back** an update.
- Do not ship OTA updates that change business logic without tests; verify that the app
  launches and that the splash/ErrorBoundary covers failures.
- Make sure the user sees the version they expect; avoid forcing an update without
  explaining whether it is critical ("This version needs to update").

## Icons, splash and assets

- Icons at all system sizes; Android adaptive icon with
  foreground/background/monochrome; iOS without transparency and without alpha where it is not
  allowed.
- Splash/logo per theme if the brief asks for it; match `expo-splash-screen` and the
  initial background (see `tema-y-sistema.md`).
- Source assets (large SVG/PNG) out of the bundle if unused; store images
  compressed and correct.

## Stores, privacy and compliance

- **App Store:** screenshots for required sizes, description, keywords, public
  privacy policy, contact data; `PrivacyInfo.xcprivacy` (privacy
  manifest) with domains/reasons for APIs; Tracking Transparency if there is tracking and
  ATT declared.
- **Play Store:** Data Safety, declaration of sensitive permissions (location,
  notifications, camera, etc.) consistent with the permissions matrix; target SDK
  required by the store; Play Families policies where applicable; Play Integrity where applicable.
- Review the review guidelines (misleading metadata, unjustified permissions, mandatory
  login without a demo account if applicable). Prepare a demo account/reviewer notes.
- Copy and screenshots represent the real app: no invented promises or figures.
- Review localized permission strings (see `i18n-rtl.md`) and the justification of
  each permission.
- Document in the privacy policy what leaves the device and how the account is deleted.

## Verification before publishing

- [ ] **Release** build tested on a physical iOS/Android device, not just dev.
- [ ] Icons/splash/status bar/edge-to-edge correct in both themes.
- [ ] Deep links/universal links/App Links verified on the production domain
      (AASA/assetlinks deployed); tested on cold start/foreground.
- [ ] Real push with production APNs/FCM credentials; Android channels/iOS
      categories (see `notificaciones-y-permisos.md`).
- [ ] Crash reporting with symbols/source maps; a test crash appears readable.
- [ ] Permissions and strings justified in the stores; privacy manifest/Data Safety up to date.
- [ ] OTA update tested and rollback documented.
- [ ] `app.json`/`app.config.ts` without secrets; repo without certificates/keystores.
- [ ] `expo doctor`/version checks clean; bundle size within
      budget (`rendimiento.md`).
- [ ] Manual touch/accessibility checklist from `testing.md` passed.
- [ ] Staged rollout plan, crash monitoring and pause/rollback criteria.

## What to avoid

- Uploading to stores a build not tested on a physical device or with
  development credentials.
- Storing secrets/certificates in the repo or in `EXPO_PUBLIC_*` variables.
- Mixing OTA with native changes without bumping the runtime version.
- Declaring permissions/data the app does not use or declaring them incompletely in Data Safety/ATT.
- Screenshots from another version or fictitious screens.
- Publishing 100% to everyone without staging or an internal channel.

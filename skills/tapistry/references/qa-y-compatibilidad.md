# Device QA and version compatibility

An app that "works on my simulator" is not an app. Define a minimum matrix of
devices/states, run it per release and keep a library compatibility table so you
do not discover breaking changes in production.

## Device and state matrix

| Axis | Minimum coverage | Why |
| --- | --- | --- |
| iOS | Latest version + one relevant previous | Back gestures, Dynamic Island, typography |
| Android | Latest + one relevant LTS; mid/low tier | Performance, edge-to-edge, permissions |
| Sizes | 320 (minimum), 375–390 (base), 430, tablet/foldable if applicable | Reflow, long text, two panels |
| Notches/islands | Device with notch/Island + one without | Safe areas, status bar, side insets |
| Orientation/multiwindow | Portrait, landscape (if supported), split/fold | Layout, keyboard, preserved state |
| Theme | Light, dark, live system switch | Contrast, chrome, splash |
| Text | Normal size and maximum accessibility size | Layout, truncation, heights |
| Accessibility | VoiceOver, TalkBack, Switch Control, reduced motion, Bold/Increase Contrast/Reduce Transparency | Complete flows operable |
| Keyboard | Virtual keyboard (emoji/autocorrect/multilingual) + external | Fields, overlays, focus |
| Network | Wi-Fi, 4G/5G, 3G/simulated slow, offline, recovery | States, retries, queues |
| Power | Power saving/low battery | Animations, background, network |
| Permissions | Granted, denied, blocked, changes in Settings | Flows with fallback |
| Lifecycle | Cold start, background→active, kill and reopen | Session, drafts, deep links |
| Language | Spanish/base locale, long language (German/French), RTL (Arabic/Hebrew) | RTL, lengths, formats |
| Data | Empty, no results, high volume, server error, corrupt data | Real states |

- Recommended minimum if there is no device farm: 1 recent iPhone, 1 small iPhone
  (or SE), 1 mid-range Android, 1 low-end Android; simulators for sizes/locales.
- Run the **manual touch/accessibility checklist** (`testing.md`) on every
  release and keep evidence of the critical flows.
- Device farm (BrowserStack/Sauce/Expo) for release builds; it does not replace
  a thumb on a real device.
- Every finding is reported with: device/OS, build/version, steps, screenshot,
  expected/actual result and severity (P0–P3 from `SKILL.md`).

## Library compatibility

Pin compatible versions and update deliberately. Names and limits are
guidance only; always verify the project's release notes and docs.

| Dependency | Compatibility note |
| --- | --- |
| Expo SDK / React Native | Update SDK and RN together; `npx expo install --check`/`expo doctor`; test the native build, not only the bundler |
| React | Follow the version required by RN/SDK; do not jump to a major without reviewing New Architecture/compiler |
| `react-native-reanimated` | `v3` mature stable; `v4` tied to worklets/New Architecture — review breaking changes in API/worklets and the Babel plugin |
| `react-native-gesture-handler` | `v2` with the new handlers API; verify gestures/sheets and root `GestureHandlerRootView` |
| `expo-router` | Version aligned to the SDK; API changes in linking/typed routes between majors; review redirect/guards |
| `@tanstack/react-query` | v5 (or the project's): `gcTime`/`isPending` API; do not mix in v4 docs |
| `@shopify/flash-list` | `v2` with new requirements/benefits; verify `estimatedItemSize`/measurement and New Arch |
| `expo-haptics` / `expo-notifications` | Permission/channel changes in recent SDKs; they require a development build for real push |
| `react-native-safe-area-context` | Edge-to-edge files and `useSafeAreaInsets`; review side insets on tablet |
| Testing (Jest/RNTL/Maestro/Detox) | RNTL/Maestro versions compatible with RN; update mocks when Reanimated/Gesture change |

- Pin versions in `package.json`/lockfile; a major upgrade goes in its own
  branch/PR with a native release build, E2E smoke and the manual checklist.
- Read breaking changes before bumping a major; note the tested version in the
  project's README/CHANGELOG.
- Do not update two majors of critical libraries in the same release; isolate failures.
- `npx expo install` pins compatible versions; avoid blind `npm install` for
  Expo packages.
- In Expo Go, specific native modules are missing (real push, widgets, etc.);
  validate in a development build/release.
- If a snippet in this skill clashes with a version in the project, adapt the API and
  the repo's editor/AGENTS must reflect the real version (do not assume names).

## Automation and regression

- CI: lint, typecheck, unit/component tests and skill validations.
- Critical E2E in CI/nightly with a real build; release smoke on device/farm.
- Visual snapshots per size and theme; review the diff, do not approve blindly.
- Upgrade test: branch with `expo install --fix`, release build, critical flows,
  memory/startup before and after.
- Record the SDK/library version and date of the last manual QA in the project.

## Release QA checklist

- [ ] Minimum matrix covered: iOS/Android, small/base/tablet size, notch,
      maximum text and light/dark theme.
- [ ] Virtual/external keyboard, offline, denied/blocked permissions and cold start
      tested.
- [ ] RTL and long locale reviewed; localized numbers/dates.
- [ ] VoiceOver/TalkBack/Switch Control and reduced motion in critical flows.
- [ ] Release build (not dev) tested on a physical device; device farm/smoke.
- [ ] `expo doctor`/`install --check` clean; library versions documented.
- [ ] Findings with severity and owner; P0/P1 blockers closed before stores.
- [ ] Evidence/screenshots of the manual checklist stored with the version.

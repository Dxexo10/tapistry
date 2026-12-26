# Mobile testing

Pyramid: pure domain → data → component/screen → critical E2E → manual
touch/accessibility checklist. A test does not replace seeing the render on a
device.

## Domain (unit)

- Pure rules, aggregations and formats; no React or network.
- Pure functions; event payloads and edge cases (empty, zero, very large).
- This is the cheapest and most valuable test; start here.

## Data (contracts)

- Test adapters against a mock HTTP/fixtures; errors, retries and response
  validation (Zod).
- Query hooks with a test `QueryClientProvider`, `renderHook` and error/loading state.
- Mutations: optimistic applied, rollback on error and correct invalidation.

## Components and screens (RNTL)

- `@testing-library/react-native`; query by `role`, `label`, visible `text`, not
  by `testID` unless there is no alternative.
- Use `userEvent`/`fireEvent` on the real control, not on the bottom-level.
- Verify: press feedback (visible pressed state), disabled/loading state,
  `onPress` fires only once, haptic mock called (or not) according to the map.
- Global mocks: `react-native-reanimated` (official mock), `react-native-gesture-handler`,
  `expo-haptics`; `jest.setup` with cleanup.
- Async with `findBy*`/`waitFor`; `act` only when appropriate.
- Accessibility: assert `accessibilityRole`, `accessibilityState` and `accessibilityLabel` on each control; selected/disabled state.

Touch test example:

```tsx
import { render, userEvent } from '@testing-library/react-native';
import * as Haptics from 'expo-haptics';
import { PrimaryButton } from '../PrimaryButton';

jest.mock('expo-haptics');

it('fires a medium haptic on confirm', async () => {
  const onPress = jest.fn();
  const user = userEvent.setup();
  const { getByRole } = render(<PrimaryButton label="Save" onPress={onPress} />);

  await user.press(getByRole('button', { name: 'Save' }));

  expect(onPress).toHaveBeenCalledTimes(1);
  expect(Haptics.impactAsync).toHaveBeenCalledWith('medium');
});
```

## Reproducible setup

- Configure Jest once in the project: `jest.config`, `jest.setup`, official
  mocks and a render helper. Without this, every test invents its own setup.
- Global mocks in `jest.setup.ts`: `react-native-reanimated` (official mock),
  `react-native-gesture-handler`, `expo-haptics`, `react-native-safe-area-context`
  and `expo-router`/navigator when applicable; clean between tests (`afterEach`).
- `renderWithProviders` helper with `SafeAreaProvider`, `ThemeProvider`, test query client
  and in-memory navigation; returns utilities and does not hide the tree.
- Stable semantic `testID`/labels per component; fixture factories per
  domain (`makeTask`, `makeUser`) with typed overrides.
- HTTP mocks (MSW or mock repository adapter); never real network in unit tests.

Setup example:

```ts
// jest.setup.ts
import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

jest.mock('expo-haptics', () => ({
  selectionAsync: jest.fn(),
  impactAsync: jest.fn(),
  notificationAsync: jest.fn(),
}));
```

## Navigation, deep links, permissions and offline

- Navigation tests with in-memory router: render the real layout, navigate,
  check back stack, params and guard redirect; no asserts only on isolated
  utils.
- Deep links: mocked `Linking.getInitialURL`/listener for cold start and
  foreground; verify route, auth and back stack (see `enrutado-deep-links.md`).
- Permissions/notifications: mock `expo-notifications`, `expo-local-authentication`
  and the camera/location permission; cover granted/denied/blocked and
  `openSettings`.
- Offline/retry: simulate network error, timeout and recovery; assert `offline`
  state, manual retry and optimistic mutation rollback.
- Gestures: use `fireEvent`/`userEvent` with Gesture Handler mock; if the gesture
  is critical, leave the real E2E for device (unit tests lie about physics).
- Auth/session: `checking → signedIn → expired → signedOut`, failed refresh and
  token cleanup.

## E2E in the repo and CI

- Keep Maestro flows in the repo (`.maestro/` or `e2e/`) per critical
  scenario; do not generate them at random.
- Add a CI script for unit/component tests on every push and, if the
  project allows it, E2E on nightly or on manual labels (standalone device E2E
  is expensive and flaky).
- Include a minimal `smoke` on pull request (launch, login/demo, main
  navigation) and run the full suite on main/nightly.
- Capture artifacts (screenshots, logs) only on failure; limit retries to 1
  so flakiness is not hidden.
- Controlled test dataset (test accounts, staging environment); never point
  E2E to production.

## E2E (Maestro recommended; Detox if the project already uses it)

- Cover critical flows: login/entry, create/edit, main navigation, recoverable
  error. Do not automate everything.
- Maestro: YAML per flow with `testID`/accessible text; wait for elements, not
  a fixed `sleep`.
- Run on iOS and Android; one flow per scenario; controlled test data.
- Avoid fragile index selectors; use semantic labels/testID.
- Report screenshots on failure; fix the flaky test instead of blindly re-retrying it.

Maestro example:

```yaml
appId: com.example.app
---
- launchApp
- tapOn:
    id: "new-project-button"
- inputText:
    id: "project-name-input"
    text: "Home"
- tapOn: "Save"
- assertVisible: "Home"
```

## Screenshots and visual

- Snapshots at 320/375/430 px (and tablet if applicable) and in the supported themes.
- Actually review the visual diff; do not approve snapshots blindly.
- Verify skeleton vs real layout, large text and empty state.

## Accessibility and manual

- Automated: role/label/state asserts in RNTL; there is no complete axe for RN,
  so complement it with manual review.
- Manual per release or when building a critical component:
  - VoiceOver (iOS) and TalkBack (Android): main walkthrough, states, focus.
  - Maximum large text and reduced motion.
  - One thumb, safe areas, external keyboard.
  - Press feedback on a real device and haptic on touch.

## Scripts and commands

Detect the real scripts:

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e       # Maestro/Detox depending on the project
npx maestro test .maestro/
```

Do not report a verification without running it and seeing the result. If it fails, fix it
before closing. Shut down simulators/dev servers when done.

## Checklist

- [ ] Pure domain tested; data with HTTP mock.
- [ ] Reproducible `jest.setup` and `renderWithProviders`; official mocks.
- [ ] Navigation/deep links/permissions/offline/auth covered with mocks.
- [ ] Components with RNTL: press, disabled/loading, haptic mock.
- [ ] E2E of critical flows stable, in repo and with CI script.
- [ ] Screenshots in supported sizes and themes reviewed.
- [ ] Manual touch/accessibility checklist completed or declared pending.

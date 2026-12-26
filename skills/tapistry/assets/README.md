# Code assets

**Real, copyable templates** (TypeScript) for starting a screen with Tapistry's
touch and tokens. Adapt them to the project; if you already have a design system,
use its tokens instead of the sample values.

| File | What it provides |
| --- | --- |
| `tokens.ts` | Sample semantic tokens (preset `tinta-minimal`), with `fieldBorder`, `focus`, elevation, and motion |
| `haptics.ts` | `HapticKind` type, action→haptic map, and `playHaptic` with a global preference |
| `tactile-pressable.tsx` | `TactilePressable`: 90 ms press-in, release spring, haptic, reduced motion, disabled, focus, loading, and selected |
| `theme-provider.tsx` | `ThemeProvider`/`useTheme`: persisted `system|light|dark` preference, light/dark tokens, and live switching |
| `ejemplo-pantalla.tsx` | `TodayScreen` screen: list, states, safe areas, and primary button |

## Requirements in your project

- React Native + TypeScript (strict mode recommended).
- `react-native-reanimated` (with its Babel plugin configured) and `expo-haptics`
  (or adapt `haptics.ts` to `react-native-haptic-feedback`/native).
- `react-native-safe-area-context` for `useSafeAreaInsets` in the example.

## How to integrate them

1. Copy the files to `components/ui/` or `lib/` depending on the project structure.
2. Replace the values in `tokens.ts` with existing tokens; do not duplicate
   variables or loose hex values in components.
3. Adjust `HAPTIC_MAP` if the product uses a different action nomenclature.
4. Connect the example's `onAddTask` to real navigation (expo-router/react-navigation).
5. Verify the result on a device: press feedback, haptics, screen readers, large
   text, reduced motion, and 320/375/430 px sizes.
6. Run your project's lint/typecheck/tests after integrating.

## Notes

- Press feedback uses `withTiming` in `onPressIn` and `withSpring` in `onPressOut`;
  it follows the contract in `references/tacto.md`.
- `TactilePressable` inherits `Pressable` props: pass it `accessibilityRole`,
  `accessibilityLabel`, `accessibilityState`, and `testID` as in the example.
- `TactilePressable` covers default, pressed, focus, disabled, loading, and selected.
  The **error** state comes from the product component (`TextField`/`Button`), with
  border/icon/label and a screen reader announcement.
- `tokens.ts` is the light theme (`tinta-minimal`); `theme-provider.tsx` includes
  the reference dark theme (`nocturno-suave`) derived from the same roles. Adapt it
  to MMKV/the project's storage and add StatusBar/Android navigation at the root.
- These templates are not compiled in this repo (no RN dependencies installed);
  they are references to copy and type in the target project.

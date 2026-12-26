# Touch: tap feedback and haptics

Touch is the signature of this skill. A button that responds late, moves under the
finger or vibrates on every tap ruins the feel. This file defines the contract.

## Touch contract

1. **Immediacy:** the pressed state appears on `onPressIn` (<50 ms from first
   contact). Never wait for `onPress` (which fires on release).
2. **Physics:** on release or cancel, the visual returns with a short spring, not a
   hard cut. The response feels like a real object.
3. **Restraint:** the visual change is small (≤3% scale) and the animation lasts as
   long as a finger takes to react.
4. **Consistency:** all buttons, rows, chips and toggles share the same press state
   and the same timings.
5. **Cause and effect:** the haptic matches the action (selection, impact,
   notification) and happens at the exact moment of the gesture or the result.
6. **Never on inactive elements:** disabled, scroll, keyboard or loading never
   trigger touch feedback.

## Press anatomy

| Phase | Trigger | Visual | Haptic |
| --- | --- | --- | --- |
| Rest | — | `scale 1`, `opacity 1` | — |
| Press-in | `onPressIn` | `scale 0.97`, `opacity 0.92` over 90 ms | Whatever the control defines |
| Cancel / drag out | `onPressOut` without `onPress` | spring to `scale 1` | None |
| Press-out (valid tap) | `onPressOut` | spring to `scale 1` in ~180 ms | Success, if applicable |
| Disabled | — | `opacity 0.4`, no scale | None |

- The touch area **does not move**: the transform scales the visual inside the
  layout, never changes position/size and never causes reflow.
- For large surfaces (cards, rows, sheets) use `scale 0.98` or opacity only
  (0.9); if there are many rows, don't scale each one if it feels nervous.
- On Android, combine the native ripple (`android_ripple`) with the scale feedback
  only if the project allows it; on iOS there's no native ripple: use the press state.
- If the control has an animated icon, the icon responds together with the
  container; don't add a second choreography.

## Haptics map

Use the available API (`expo-haptics` in Expo, `react-native-haptic-feedback` or
native). One haptic per intent; **never** combine several.

| Action | API (expo-haptics) | Strength |
| --- | --- | --- |
| Change tab, segment, chip, picker | `selectionAsync()` | selection |
| Toggle / switch / checkbox / radio | `impactAsync(Light)` | light |
| Secondary / ghost / icon button | `impactAsync(Light)` | light |
| Primary action / confirm | `impactAsync(Medium)` | medium |
| Confirmed destructive action | `impactAsync(Heavy)` | heavy (rare) |
| Dropping a dragged item in place | `impactAsync(Medium)` | medium |
| Operation completed successfully | `notificationAsync(Success)` | success |
| Operation error | `notificationAsync(Error)` | error |
| Warning / limit reached | `notificationAsync(Warning)` | warning |

Rules:

- **Never** on scroll, momentum, keyboard, search while typing, or when the user
  taps faster than ~150 ms.
- **Never** on disabled or on `onPressIn` if the action can be cancelled (the haptic
  goes on the valid action or on the result, not on the first contact except for toggles).
- **Never** on every button out of inertia: the haptic reinforces what matters, it
  doesn't fill gaps.
- The haptic is **never** the only feedback: there is always a visual change, an
  accessible state and, where applicable, a content change.
- Respect a user preference (`hapticsEnabled`) if the product offers it; the system
  setting doesn't always allow turning them off.

## Long press and gestures

- Long press: when the threshold is passed (400–500 ms) `impactAsync(Light)` and show
  progress/state change; on release, `Light` or the haptic of the action.
- Drag to reorder: `Light` haptic on lift and `Medium` on drop in place.
- Swipe for action: `Light` on open; the action itself carries its own haptic on
  confirmation. Confirmed destructive action: `Heavy`; `Warning` only for warnings
  or limits reached.
- Swiping a sheet: don't vibrate on every pixel; `Light` when crossing a detent
  if the UI supports it, or none.

## Control states

| State | Visual | Behavior |
| --- | --- | --- |
| Default | `opacity 1`, background/label defined | Receives touch |
| Pressed | scale 0.97 + opacity 0.92 | Immediate feedback |
| Focus (external keyboard) | Visible ring of 2–3 px | Navigable with Tab |
| Disabled | opacity 0.4 | No press state, no haptic, doesn't receive touch |
| Loading | Spinner where the icon goes; text and width stable | Doesn't re-trigger, no haptic until finished |
| Error | Error border/icon/label, without changing the size | Announces the error to the screen reader |
| Selected | Background/accent/indicator + accessible state | Selection haptic on change |

- While loading, block the action (disabled) but keep the width so the layout
  doesn't shift; the success/error haptic comes at completion.
- State is communicated with color + shape/text, never color alone.
- `accessibilityState={{ disabled, busy, selected }}` reflects the real state.
- `TactilePressable` covers default, pressed, focus, disabled, selected and loading.
  The **error** state is provided by the product component (`TextField`/`Button`):
  border/icon/label + screen reader announcement, without changing the size.

## Reduced motion and preferences

- `useReducedMotion()` (Reanimated) or `AccessibilityInfo.isReduceMotionEnabled`:
  - removes scale, parallax and stagger;
  - replaces them with a 120 ms fade or an instant change;
  - keeps the state change and its accessible announcement.
- The haptic can stay if the user hasn't turned it off; it isn't motion.
- Sound is **off by default**; only if the brief asks for it, subtle and never as a
  substitute for visual feedback.

## Reusable recipe (React Native + Reanimated)

```tsx
import { useState } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import Animated, {
  useAnimatedStyle, useSharedValue, useReducedMotion,
  withSpring, withTiming,
} from 'react-native-reanimated';
import { playHaptic, type HapticKind } from './haptics';
import { tokens } from './tokens';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function TactilePressable({
  haptic = 'light',
  disabled,
  loading = false,
  selected = false,
  style,
  onPressIn,
  onPressOut,
  onPress,
  onFocus,
  onBlur,
  ...rest
}: PressableProps & {
  haptic?: HapticKind;
  loading?: boolean;
  selected?: boolean;
}) {
  const pressed = useSharedValue(0);
  const reduceMotion = useReducedMotion();
  const [focused, setFocused] = useState(false);
  const isDisabled = !!disabled;
  const isBlocked = isDisabled || loading;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: reduceMotion || isBlocked ? 1 : 1 - pressed.value * 0.03 }],
    opacity: isDisabled ? 0.4 : 1 - pressed.value * 0.08,
  }));

  const focusStyle =
    focused && !isBlocked
      ? ({ outlineWidth: 2, outlineColor: tokens.color.focus,
           outlineOffset: 2, outlineStyle: 'solid' } as const)
      : null;

  return (
    <AnimatedPressable
      {...rest}
      disabled={isBlocked}
      accessibilityState={{
        ...(rest.accessibilityState ?? {}),
        disabled: isDisabled,
        busy: loading || rest.accessibilityState?.busy,
        selected: selected || rest.accessibilityState?.selected,
      }}
      onPressIn={(e) => {
        if (!isBlocked) pressed.value = withTiming(1, { duration: 90 });
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        pressed.value = withSpring(0, { damping: 18, stiffness: 320, mass: 0.7 });
        onPressOut?.(e);
      }}
      onPress={(e) => {
        if (!isBlocked && haptic !== 'none') void playHaptic(haptic);
        onPress?.(e);
      }}
      onFocus={(e) => { setFocused(true); onFocus?.(e); }}
      onBlur={(e) => { setFocused(false); onBlur?.(e); }}
      style={[style, animatedStyle, focusStyle]}
    />
  );
}
```

Notes:

- `haptic` defaults to `light`; for a tab/segment pass `selection`, for the primary
  action `medium`.
- If the tap opens a navigation, the selection haptic must fire at the moment of the
  tap; it isn't repeated at the destination.
- For asynchronous success, call `Haptics.notificationAsync(Success)` when the
  mutation confirms, not before.

## Feel checklist

- [ ] The press is visible on first contact, not on release.
- [ ] Release with spring; no visible bounces or cuts.
- [ ] The layout doesn't move when pressed; the touch area is stable.
- [ ] Haptic consistent with the map; never two in a row for one action.
- [ ] Nothing vibrates on scroll, keyboard, disabled or loading.
- [ ] loading/error/disabled states with clear, accessible feedback.
- [ ] Reduced motion respected; the state remains understandable.
- [ ] Works one-handed and with large text.
- [ ] The haptic is never the only cue.

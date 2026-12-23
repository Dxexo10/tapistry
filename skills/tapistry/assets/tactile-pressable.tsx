import { useState } from 'react';
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { playHaptic, type HapticKind } from './haptics';
import { tokens } from './tokens';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type TactilePressableProps = Omit<PressableProps, 'style'> & {
  haptic?: HapticKind;
  style?: StyleProp<ViewStyle>;
  loading?: boolean;
  selected?: boolean;
  focusColor?: string;
};

export function TactilePressable({
  haptic = 'light',
  disabled,
  loading = false,
  selected = false,
  focusColor = tokens.color.focus,
  onPressIn,
  onPressOut,
  onPress,
  onFocus,
  onBlur,
  style,
  ...rest
}: TactilePressableProps) {
  const pressed = useSharedValue(0);
  const reduceMotion = useReducedMotion();
  const [focused, setFocused] = useState(false);
  const isDisabled = !!disabled;
  const isBlocked = isDisabled || loading;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: reduceMotion || isBlocked ? 1 : 1 - pressed.value * 0.03,
      },
    ],
    opacity: isDisabled ? 0.4 : 1 - pressed.value * 0.08,
  }));

  const focusStyle =
    focused && !isBlocked
      ? ({
          outlineWidth: 2,
          outlineColor: focusColor,
          outlineOffset: 2,
          outlineStyle: 'solid',
        } as ViewStyle)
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
      onPressIn={(event) => {
        if (!isBlocked) {
          pressed.value = withTiming(1, { duration: 90 });
        }
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        pressed.value = withSpring(0, {
          damping: 18,
          stiffness: 320,
          mass: 0.7,
        });
        onPressOut?.(event);
      }}
      onPress={(event) => {
        if (!isBlocked && haptic !== 'none') {
          void playHaptic(haptic);
        }
        onPress?.(event);
      }}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      style={[style, animatedStyle, focusStyle]}
    />
  );
}

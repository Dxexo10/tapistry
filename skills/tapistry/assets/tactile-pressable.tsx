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

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type TactilePressableProps = Omit<PressableProps, 'style'> & {
  haptic?: HapticKind;
  style?: StyleProp<ViewStyle>;
};

export function TactilePressable({
  haptic = 'light',
  disabled,
  onPressIn,
  onPressOut,
  onPress,
  style,
  ...rest
}: TactilePressableProps) {
  const pressed = useSharedValue(0);
  const reduceMotion = useReducedMotion();
  const isDisabled = !!disabled;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: reduceMotion ? 1 : 1 - pressed.value * 0.03 }],
    opacity: 1 - pressed.value * 0.08,
  }));

  return (
    <AnimatedPressable
      {...rest}
      disabled={disabled}
      accessibilityState={{
        ...(rest.accessibilityState ?? {}),
        disabled: isDisabled,
      }}
      onPressIn={(event) => {
        if (!isDisabled) {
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
        if (!isDisabled && haptic !== 'none') {
          void playHaptic(haptic);
        }
        onPress?.(event);
      }}
      style={[style, animatedStyle]}
    />
  );
}

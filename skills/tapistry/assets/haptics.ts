import * as Haptics from 'expo-haptics';

export type HapticKind =
  | 'none'
  | 'selection'
  | 'light'
  | 'medium'
  | 'heavy'
  | 'success'
  | 'warning'
  | 'error';

export const HAPTIC_MAP = {
  tabChange: 'selection',
  chipSelect: 'selection',
  segmentChange: 'selection',
  toggle: 'light',
  secondaryButton: 'light',
  iconButton: 'light',
  undo: 'light',
  primaryAction: 'medium',
  fabPress: 'medium',
  swipeCommit: 'medium',
  dragDrop: 'medium',
  destructiveConfirm: 'heavy',
  success: 'success',
  error: 'error',
  warning: 'warning',
} as const satisfies Record<string, HapticKind>;

export type HapticAction = keyof typeof HAPTIC_MAP;

let hapticsEnabled = true;

export function setHapticsEnabled(enabled: boolean): void {
  hapticsEnabled = enabled;
}

export async function playHaptic(kind: HapticKind): Promise<void> {
  if (!hapticsEnabled || kind === 'none') return;

  switch (kind) {
    case 'selection':
      await Haptics.selectionAsync();
      break;
    case 'light':
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      break;
    case 'medium':
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      break;
    case 'heavy':
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      break;
    case 'success':
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      break;
    case 'warning':
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      break;
    case 'error':
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      break;
  }
}

export function hapticFor(action: HapticAction): HapticKind {
  return HAPTIC_MAP[action];
}

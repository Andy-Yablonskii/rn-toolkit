import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

const canVibrate = Platform.OS !== 'web';

/** Light tap — button presses, toggles */
export async function lightHaptic() {
  if (!canVibrate) return;
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}

/** Medium tap — selections, confirmations */
export async function mediumHaptic() {
  if (!canVibrate) return;
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
}

/** Heavy tap — destructive actions, important events */
export async function heavyHaptic() {
  if (!canVibrate) return;
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
}

/** Success / error / warning notification feedback */
export async function notificationHaptic(
  type: 'success' | 'error' | 'warning' = 'success'
) {
  if (!canVibrate) return;
  const map = {
    success: Haptics.NotificationFeedbackType.Success,
    error: Haptics.NotificationFeedbackType.Error,
    warning: Haptics.NotificationFeedbackType.Warning,
  };
  await Haptics.notificationAsync(map[type]);
}

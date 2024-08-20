import { Platform, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const isWeb = Platform.OS === 'web';

export const screenWidth = width;
export const screenHeight = height;

/** True on iPhones with notch / dynamic island (rough heuristic) */
export const hasNotch = isIOS && !Platform.isPad && height >= 812;

/** Major OS version number */
export const osVersion = parseInt(String(Platform.Version), 10);

/**
 * Returns a fresh snapshot of window dimensions.
 * Useful after orientation changes.
 */
export function getScreenDimensions() {
  const dims = Dimensions.get('window');
  return { width: dims.width, height: dims.height };
}

/**
 * Select a value based on platform.
 */
export function platformSelect<T>(options: { ios: T; android: T; web?: T }): T {
  if (isWeb && options.web !== undefined) return options.web;
  return isIOS ? options.ios : options.android;
}

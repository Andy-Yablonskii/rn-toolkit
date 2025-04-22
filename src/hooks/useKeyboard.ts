import { useState, useEffect } from 'react';
import { Keyboard, Platform, KeyboardEvent } from 'react-native';

interface KeyboardState {
  visible: boolean;
  height: number;
}

/**
 * Tracks keyboard visibility and height.
 * Handles platform differences between iOS and Android.
 */
export function useKeyboard(): KeyboardState {
  const [keyboard, setKeyboard] = useState<KeyboardState>({
    visible: false,
    height: 0,
  });

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const onShow = (e: KeyboardEvent) => {
      setKeyboard({ visible: true, height: e.endCoordinates.height });
    };

    const onHide = () => {
      setKeyboard({ visible: false, height: 0 });
    };

    const showSub = Keyboard.addListener(showEvent, onShow);
    const hideSub = Keyboard.addListener(hideEvent, onHide);

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return keyboard;
}

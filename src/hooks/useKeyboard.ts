import { useState, useEffect } from 'react';
import { Keyboard, KeyboardEvent } from 'react-native';

interface KeyboardState {
  visible: boolean;
  height: number;
}

/**
 * Tracks keyboard visibility and height.
 */
export function useKeyboard(): KeyboardState {
  const [keyboard, setKeyboard] = useState<KeyboardState>({
    visible: false,
    height: 0,
  });

  useEffect(() => {
    const onShow = (e: KeyboardEvent) => {
      setKeyboard({ visible: true, height: e.endCoordinates.height });
    };

    const onHide = () => {
      setKeyboard({ visible: false, height: 0 });
    };

    const showSub = Keyboard.addListener('keyboardWillShow', onShow);
    const hideSub = Keyboard.addListener('keyboardWillHide', onHide);

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return keyboard;
}

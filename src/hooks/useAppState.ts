import { useState, useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';

/**
 * Tracks app state (active, background, inactive).
 * Optionally calls a handler when the app comes to foreground.
 */
export function useAppState(onForeground?: () => void) {
  const [appState, setAppState] = useState<AppStateStatus>(AppState.currentState);
  const prevState = useRef<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState) => {
      if (
        prevState.current.match(/inactive|background/) &&
        nextState === 'active'
      ) {
        onForeground?.();
      }

      prevState.current = nextState;
      setAppState(nextState);
    });

    return () => sub.remove();
  }, [onForeground]);

  return appState;
}

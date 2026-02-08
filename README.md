# @ay-dev/rn-toolkit

A collection of React Native hooks and utilities I use across projects.

## Install

```bash
npm install @ay-dev/rn-toolkit
```

Peer dependencies: `react-native`, `expo`. Optional: `@react-native-async-storage/async-storage`, `expo-haptics`.

## Hooks

### `useDebounce<T>(value: T, delay?: number): T`

Returns a debounced version of the value. Default delay is 300ms.

```ts
const query = useDebounce(searchText, 500);
```

### `useKeyboard(): { visible: boolean; height: number }`

Tracks keyboard visibility and height. Handles iOS/Android differences automatically.

```ts
const { visible, height } = useKeyboard();
```

### `useAppState(onForeground?: () => void): AppStateStatus`

Tracks app state. Optionally fires a callback when the app returns to foreground.

```ts
const state = useAppState(() => refetch());
```

### `useInterval(callback: () => void, delay: number | null)`

Declarative `setInterval`. Pass `null` to pause.

```ts
useInterval(() => poll(), isActive ? 5000 : null);
```

### `useStorage<T>(key: string, defaultValue: T): [T, setter, loading]`

AsyncStorage wrapper with JSON serialization and loading state.

```ts
const [theme, setTheme, loading] = useStorage('theme', 'light');
```

## Utils

### Platform

```ts
import { isIOS, isAndroid, isWeb, screenWidth, hasNotch, platformSelect } from '@ay-dev/rn-toolkit';

const padding = platformSelect({ ios: 44, android: 24 });
```

### Haptics

```ts
import { lightHaptic, mediumHaptic, notificationHaptic } from '@ay-dev/rn-toolkit';

await lightHaptic(); // button tap
await notificationHaptic('success');
```

### Formatters

```ts
import { formatCurrency, formatPhone, formatRelativeDate } from '@ay-dev/rn-toolkit';

formatCurrency(29.99);          // "$29.99"
formatPhone('5551234567');      // "(555) 123-4567"
formatRelativeDate(someDate);   // "5m ago"
```

## License

MIT

# Custom Hooks

## useLocalStorage

A generic React hook for persisting state to browser localStorage with automatic synchronization.

### Usage

```typescript
import useLocalStorage from './hooks/useLocalStorage';

function MyComponent() {
  const [value, setValue] = useLocalStorage<string>('my-key', 'default-value');

  return (
    <div>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}
```

### Features

- **Type-safe**: Full TypeScript support with generics
- **Automatic sync**: Changes are automatically saved to localStorage
- **SSR-safe**: Handles server-side rendering gracefully
- **Cross-tab sync**: Listens to storage events for multi-tab synchronization
- **Error handling**: Gracefully handles JSON parse errors and localStorage unavailability
- **Fallback support**: Returns initial value if localStorage is inaccessible

### Parameters

- `key` (string): The localStorage key to use
- `initialValue` (T): The initial value to use if no stored value exists

### Returns

Returns a tuple `[storedValue, setValue]` similar to `useState`:

- `storedValue` (T): The current value from localStorage or initial value
- `setValue` (function): Function to update the value (supports updater function)

### Error Handling

The hook handles several error scenarios:

1. **localStorage unavailable**: Falls back to initial value and logs a warning
2. **Corrupted data**: Returns initial value if JSON parsing fails
3. **Write errors**: Logs warning but continues execution
4. **Storage event errors**: Gracefully ignores invalid storage events

All errors are logged to console with descriptive messages for debugging.

### Implementation Details

- Uses lazy initialization to read from localStorage only once on mount
- Listens to `storage` events for cross-tab synchronization
- Cleans up event listeners on unmount
- Handles both direct values and updater functions like `setState`

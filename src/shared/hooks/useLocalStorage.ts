import { useState } from 'react';

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  isValue: (value: unknown) => value is T,
): [T, (value: T) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key);
      const parsed: unknown = stored === null ? undefined : JSON.parse(stored);
      return isValue(parsed) ? parsed : initialValue;
    } catch {
      return initialValue;
    }
  });

  function update(next: T) {
    setValue(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {}
  }

  return [value, update];
}

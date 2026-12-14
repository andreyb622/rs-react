import { useEffect, useState } from 'react';

function readStorage<T>(key: string, initialValue: T, isValid: (value: unknown) => value is T): T {
  const raw = localStorage.getItem(key);
  if (raw === null) return initialValue;
  try {
    const parsed: unknown = JSON.parse(raw);
    return isValid(parsed) ? parsed : initialValue;
  } catch {
    return initialValue;
  }
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  isValid: (value: unknown) => value is T,
) {
  const [value, setValue] = useState<T>(() => readStorage(key, initialValue, isValid));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}

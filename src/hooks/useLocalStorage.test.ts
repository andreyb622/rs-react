import { act, renderHook } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

function isNumber(value: unknown): value is number {
  return typeof value === 'number';
}

beforeEach(() => {
  localStorage.clear();
});

describe('useLocalStorage', () => {
  it('returns the initial value when the key is missing', () => {
    const { result } = renderHook(() => useLocalStorage('key', 1, isNumber));

    expect(result.current[0]).toBe(1);
  });

  it('returns the stored value when it is valid', () => {
    localStorage.setItem('key', '42');

    const { result } = renderHook(() => useLocalStorage('key', 1, isNumber));

    expect(result.current[0]).toBe(42);
  });

  it('returns the initial value when the stored JSON is broken', () => {
    localStorage.setItem('key', '{broken');

    const { result } = renderHook(() => useLocalStorage('key', 1, isNumber));

    expect(result.current[0]).toBe(1);
  });

  it('returns the initial value when the stored value is invalid', () => {
    localStorage.setItem('key', JSON.stringify('text'));

    const { result } = renderHook(() => useLocalStorage('key', 1, isNumber));

    expect(result.current[0]).toBe(1);
  });

  it('writes the value to localStorage on mount', () => {
    renderHook(() => useLocalStorage('key', 1, isNumber));

    expect(localStorage.getItem('key')).toBe('1');
  });

  it('updates the state and localStorage when the value is set', () => {
    const { result } = renderHook(() => useLocalStorage('key', 1, isNumber));

    act(() => result.current[1](5));

    expect(result.current[0]).toBe(5);
    expect(localStorage.getItem('key')).toBe('5');
  });

  it('writes the value under the new key when the key changes', () => {
    const { rerender } = renderHook(({ key }) => useLocalStorage(key, 1, isNumber), {
      initialProps: { key: 'first' },
    });

    rerender({ key: 'second' });

    expect(localStorage.getItem('second')).toBe('1');
  });
});

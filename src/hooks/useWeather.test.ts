import { renderHook, waitFor } from '@testing-library/react';
import { getGeocodeCity, getWeather } from '../api/weatherApi';
import type { GeocodeCity, SearchQuery, Weather } from '../types';
import { useWeather } from './useWeather';

vi.mock('../api/weatherApi');

const geo: GeocodeCity = { lat: 48.85, long: 2.35, name: 'Paris' };
const weather: Weather = { temp: 20, code: 1, fetchedAt: 1 };
const parisQuery: SearchQuery = { city: 'Paris', unit: 'metric' };
const berlinQuery: SearchQuery = { city: 'Berlin', unit: 'imperial' };

function createDeferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((promiseResolve) => {
    resolve = promiseResolve;
  });
  return { promise, resolve };
}

beforeEach(() => {
  vi.mocked(getGeocodeCity).mockResolvedValue(geo);
  vi.mocked(getWeather).mockResolvedValue(weather);
});

afterEach(() => {
  vi.resetAllMocks();
});

describe('useWeather', () => {
  it('is idle and does not fetch without a query', () => {
    const { result } = renderHook(() => useWeather(null));

    expect(result.current).toEqual({ status: 'idle' });
    expect(getGeocodeCity).not.toHaveBeenCalled();
  });

  it('loads weather for the query', async () => {
    const { result } = renderHook(() => useWeather(parisQuery));
    expect(result.current).toEqual({ status: 'loading' });
    await waitFor(() => expect(result.current.status).toBe('success'));

    expect(result.current.result).toEqual({ ...geo, unit: 'metric', weather });
    expect(getGeocodeCity).toHaveBeenCalledWith('Paris', expect.any(AbortSignal));
    expect(getWeather).toHaveBeenCalledWith(
      { lat: geo.lat, long: geo.long },
      expect.any(AbortSignal),
    );
  });

  it('shows loading instead of the old result when the query changes', async () => {
    const { result, rerender } = renderHook(({ query }) => useWeather(query), {
      initialProps: { query: parisQuery },
    });
    await waitFor(() => expect(result.current.status).toBe('success'));
    rerender({ query: berlinQuery });
    expect(result.current).toEqual({ status: 'loading' });
    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.result?.unit).toBe('imperial');
  });

  it('returns to idle when the query becomes null', async () => {
    const { result, rerender } = renderHook(
      ({ query }: { query: SearchQuery | null }) => useWeather(query),
      { initialProps: { query: parisQuery as SearchQuery | null } },
    );
    await waitFor(() => expect(result.current.status).toBe('success'));
    rerender({ query: null });
    expect(result.current).toEqual({ status: 'idle' });
  });
});

describe('useWeather error and aborts', () => {
  it('returns the error message when the request fails', async () => {
    vi.mocked(getGeocodeCity).mockRejectedValue(new Error('City not found'));
    const { result } = renderHook(() => useWeather(parisQuery));
    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.error).toBe('City not found');
  });

  it('returns a fallback message when a non-Error is thrown', async () => {
    vi.mocked(getWeather).mockRejectedValue('boom');
    const { result } = renderHook(() => useWeather(parisQuery));
    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.error).toBe('Something went wrong.');
  });

  it('aborts the previous request and ignores its late response', async () => {
    const firstGeo = createDeferred<GeocodeCity>();
    const signals: AbortSignal[] = [];
    vi.mocked(getGeocodeCity).mockImplementation((city, signal) => {
      signals.push(signal);
      return city === 'Paris' ? firstGeo.promise : Promise.resolve({ ...geo, name: 'Berlin' });
    });

    const { result, rerender } = renderHook(({ query }) => useWeather(query), {
      initialProps: { query: parisQuery },
    });
    rerender({ query: berlinQuery });

    expect(signals[0].aborted).toBe(true);
    await waitFor(() => expect(result.current.status).toBe('success'));

    firstGeo.resolve(geo);
    await Promise.resolve();

    expect(result.current.result?.name).toBe('Berlin');
  });

  it('aborts the request on unmount', () => {
    let requestSignal: AbortSignal | undefined;
    vi.mocked(getGeocodeCity).mockImplementation((_city, signal) => {
      requestSignal = signal;
      return new Promise(() => {});
    });
    const { unmount } = renderHook(() => useWeather(parisQuery));
    unmount();
    expect(requestSignal?.aborted).toBe(true);
  });
});

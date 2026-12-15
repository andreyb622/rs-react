import { getGeocodeCity, getWeather } from './weatherApi';

const signal = new AbortController().signal;

function mockFetchJson(body: unknown, init: { ok?: boolean; status?: number } = {}) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: init.ok ?? true,
    status: init.status ?? 200,
    json: () => Promise.resolve(body),
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

function getRequestUrl(fetchMock: ReturnType<typeof vi.fn>) {
  return new URL(fetchMock.mock.calls[0][0] as string);
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('getGeocodeCity', () => {
  const validBody = {
    results: [{ latitude: 48.85, longitude: 2.35, name: 'Paris' }],
  };

  it('requests the geocoding endpoint with the encoded city and signal', async () => {
    const fetchMock = mockFetchJson(validBody);

    await getGeocodeCity('New York', signal);

    const url = getRequestUrl(fetchMock);
    expect(url.origin + url.pathname).toBe('https://geocoding-api.open-meteo.com/v1/search');
    expect(url.searchParams.get('name')).toBe('New York');
    expect(url.searchParams.get('count')).toBe('1');
    expect(fetchMock.mock.calls[0][1]).toEqual({ signal });
  });

  it('returns the first result mapped to GeocodeCity', async () => {
    mockFetchJson({
      results: [
        { latitude: 48.85, longitude: 2.35, name: 'Paris' },
        { latitude: 1, longitude: 2, name: 'Other' },
      ],
    });

    await expect(getGeocodeCity('Paris', signal)).resolves.toEqual({
      lat: 48.85,
      long: 2.35,
      name: 'Paris',
    });
  });

  it.each([
    ['body is not an object', null],
    ['results is missing', {}],
    ['results is empty', { results: [] }],
    ['result is not an object', { results: ['Paris'] }],
    ['latitude is not a number', { results: [{ latitude: '1', longitude: 2, name: 'Paris' }] }],
    ['longitude is not a number', { results: [{ latitude: 1, longitude: '2', name: 'Paris' }] }],
    ['name is not a string', { results: [{ latitude: 1, longitude: 2, name: 5 }] }],
  ])('throws not found when %s', async (_case, body) => {
    mockFetchJson(body);

    await expect(getGeocodeCity('Nowhere', signal)).rejects.toThrow(
      'City "Nowhere" was not found.',
    );
  });

  it('throws on a non-ok response', async () => {
    mockFetchJson({}, { ok: false, status: 500 });

    await expect(getGeocodeCity('Paris', signal)).rejects.toThrow('HTTP 500');
  });

  it('propagates a network error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    await expect(getGeocodeCity('Paris', signal)).rejects.toThrow('offline');
  });
});

describe('getWeather', () => {
  const query = { lat: 48.85, long: 2.35 };

  it('requests the forecast endpoint with coordinates, fields and signal', async () => {
    const fetchMock = mockFetchJson({
      current: { temperature_2m: 20, weather_code: 1 },
    });

    await getWeather(query, signal);

    const url = getRequestUrl(fetchMock);
    expect(url.origin + url.pathname).toBe('https://api.open-meteo.com/v1/forecast');
    expect(url.searchParams.get('latitude')).toBe('48.85');
    expect(url.searchParams.get('longitude')).toBe('2.35');
    expect(url.searchParams.get('current')).toBe('temperature_2m,weather_code');
    expect(fetchMock.mock.calls[0][1]).toEqual({ signal });
  });

  it('returns mapped weather with the fetch timestamp', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(1_700_000_000_000);
    mockFetchJson({ current: { temperature_2m: -3.5, weather_code: 71 } });

    await expect(getWeather(query, signal)).resolves.toEqual({
      temp: -3.5,
      code: 71,
      fetchedAt: 1_700_000_000_000,
    });
  });

  it.each([
    ['body is not an object', null],
    ['current is missing', {}],
    ['current is not an object', { current: 5 }],
    ['temperature is not a number', { current: { temperature_2m: '20', weather_code: 1 } }],
    ['weather code is not a number', { current: { temperature_2m: 20, weather_code: '1' } }],
  ])('throws unknown data when %s', async (_case, body) => {
    mockFetchJson(body);

    await expect(getWeather(query, signal)).rejects.toThrow('unknown data');
  });

  it('throws on a non-ok response', async () => {
    mockFetchJson({}, { ok: false, status: 404 });

    await expect(getWeather(query, signal)).rejects.toThrow('HTTP 404');
  });
});

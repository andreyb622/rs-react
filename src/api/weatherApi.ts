import type { GeocodeCity, Weather, WeatherQuery } from '../types';

async function getJson(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal: signal });

  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data: unknown = await response.json();
  return data;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseGeocodeCityJson(data: unknown): GeocodeCity | undefined {
  if (!isObject(data) || !Array.isArray(data.results)) return undefined;

  const [result] = data.results;

  if (
    !isObject(result) ||
    typeof result.latitude !== 'number' ||
    typeof result.longitude !== 'number' ||
    typeof result.name !== 'string'
  )
    return undefined;

  return {
    lat: result.latitude,
    long: result.longitude,
    name: result.name,
  };
}

function parseWeatherJson(data: unknown): Weather {
  if (
    !isObject(data) ||
    !isObject(data.current) ||
    typeof data.current.temperature_2m !== 'number' ||
    typeof data.current.weather_code !== 'number'
  ) {
    throw new Error('unknown data');
  }

  return {
    temp: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}

export async function getGeocodeCity(city: string, signal: AbortSignal): Promise<GeocodeCity> {
  const params = new URLSearchParams({
    name: city,
    count: '1',
  });

  const data = await getJson(`https://geocoding-api.open-meteo.com/v1/search?${params}`, signal);

  const cityGeo = parseGeocodeCityJson(data);
  if (!cityGeo) {
    throw new Error(`City "${city}" was not found.`);
  }

  return cityGeo;
}

export async function getWeather(
  { lat, long }: WeatherQuery,
  signal: AbortSignal,
): Promise<Weather> {
  const params = new URLSearchParams({
    latitude: lat.toString(),
    longitude: long.toString(),
    current: 'temperature_2m,weather_code',
  });

  const data = await getJson(`https://api.open-meteo.com/v1/forecast?${params}`, signal);
  return parseWeatherJson(data);
}

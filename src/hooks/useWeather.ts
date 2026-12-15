import { useEffect, useState } from 'react';
import { getGeocodeCity, getWeather } from '../api/weatherApi';
import type { GeocodeCity, SearchQuery, Status, Unit, Weather } from '../types';

export type SearchResult = GeocodeCity & {
  unit: Unit;
  weather: Weather;
};

type SearchState = {
  status: Status;
  result?: SearchResult;
  error?: string;
};

type WeatherState = {
  query: SearchQuery;
  searchState: SearchState;
};

export function useWeather(query: SearchQuery | null): SearchState {
  const [weatherState, setWeatherState] = useState<WeatherState | null>(null);

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();
    async function load(currentQuery: SearchQuery) {
      try {
        const geo = await getGeocodeCity(currentQuery.city, controller.signal);
        const weather = await getWeather({ lat: geo.lat, long: geo.long }, controller.signal);
        setWeatherState({
          query: currentQuery,
          searchState: {
            result: { weather: weather, ...geo, unit: currentQuery.unit },
            status: 'success',
          },
        });
      } catch (error) {
        if (controller.signal.aborted) return;

        const message = error instanceof Error ? error.message : 'Something went wrong.';

        setWeatherState({
          query: currentQuery,
          searchState: {
            error: message,
            status: 'error',
          },
        });
      }
    }

    load(query);
    return () => controller.abort();
  }, [query]);

  if (!query) return { status: 'idle' };
  if (weatherState?.query !== query) return { status: 'loading' };
  return weatherState.searchState;
}

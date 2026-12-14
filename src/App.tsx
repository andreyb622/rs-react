import { useCallback, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ErrorTrigger } from './components/ErrorTrigger';
import { SavedLocations } from './components/SavedLocations';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useWeather, type SearchResult } from './hooks/useWeather';
import type { SavedLocation, SearchQuery } from './types';
import { createLocationId } from './utils/createLocationId';
import { isSavedLocations } from './utils/isSavedLocations';
import { savedLocationsReducer, type SavedLocationsAction } from './utils/savedLocationsReducer';
export function App() {
  const [query, setQuery] = useState<SearchQuery | null>(null);
  const search = useWeather(query);
  const [locations, setLocations] = useLocalStorage<SavedLocation[]>(
    'saved-locations',
    [],
    isSavedLocations,
  );
  const resultSearch = search.status === 'success' ? search.result : undefined;
  const dispatch = useCallback(
    (action: SavedLocationsAction) =>
      setLocations((current) => savedLocationsReducer(current, action)),
    [setLocations],
  );
  function handleSave(result: SearchResult) {
    dispatch({
      type: 'add',
      location: {
        id: createLocationId(result),
        name: result.name,
        lat: result.lat,
        long: result.long,
        unit: result.unit,
        weather: result.weather,
        status: 'success',
      },
    });
  }
  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={setQuery} />
      {search.status === 'loading' && <p>Loading...</p>}
      {search.status === 'error' && <p>{search.error}</p>}
      {resultSearch && (
        <ErrorBoundary>
          <WeatherCard
            result={resultSearch}
            isSaved={locations.some((location) => location.id === createLocationId(resultSearch))}
            onSave={() => handleSave(resultSearch)}
          />
          <ErrorTrigger />
        </ErrorBoundary>
      )}
      <SavedLocations locations={locations} dispatch={dispatch} />
    </main>
  );
}

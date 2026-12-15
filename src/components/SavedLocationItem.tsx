import { useEffect, type Dispatch } from 'react';
import { getWeather } from '../api/weatherApi';
import type { SavedLocation } from '../types';
import { formatTemperature } from '../utils/formatTemperature';
import type { SavedLocationsAction } from '../utils/savedLocationsReducer';

type SavedLocationItemProps = {
  location: SavedLocation;
  dispatch: Dispatch<SavedLocationsAction>;
};

export function SavedLocationItem({ location, dispatch }: SavedLocationItemProps) {
  const { id, lat, long, status } = location;

  useEffect(() => {
    if (status !== 'loading') return;
    const controller = new AbortController();

    getWeather({ lat: lat, long: long }, controller.signal)
      .then((weather) => dispatch({ type: 'fetchSuccess', id, weather }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const message = error instanceof Error ? error.message : 'Something went wrong.';
        dispatch({ type: 'fetchError', id, error: message });
      });

    return () => controller.abort();
  }, [id, lat, long, status, dispatch]);

  return (
    <li className="saved-location">
      <strong>{location.name}</strong>
      {location.weather && <span>{formatTemperature(location.weather.temp, location.unit)}</span>}
      {status === 'loading' && <span> Loading...</span>}
      {status === 'error' && <span> {location.error}</span>}
      <button
        type="button"
        onClick={() => dispatch({ type: 'refetch', id })}
        disabled={status === 'loading'}
      >
        Refetch
      </button>
      <button type="button" onClick={() => dispatch({ type: 'remove', id })}>
        Remove
      </button>
    </li>
  );
}

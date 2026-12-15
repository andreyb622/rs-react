import type { SavedLocation, Weather } from '../types';

export type SavedLocationsAction =
  | { type: 'add'; location: SavedLocation }
  | { type: 'remove'; id: string }
  | { type: 'refetch'; id: string }
  | { type: 'fetchSuccess'; id: string; weather: Weather }
  | { type: 'fetchError'; id: string; error: string };

function updateById(
  locations: SavedLocation[],
  id: string,
  changes: Partial<SavedLocation>,
): SavedLocation[] {
  return locations.map((location) => (location.id === id ? { ...location, ...changes } : location));
}

export function savedLocationsReducer(
  locations: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'add':
      if (locations.some((location) => location.id === action.location.id)) return locations;
      return [...locations, action.location];
    case 'remove':
      return locations.filter((location) => location.id !== action.id);
    case 'refetch':
      return updateById(locations, action.id, {
        status: 'loading',
        error: undefined,
      });
    case 'fetchSuccess':
      return updateById(locations, action.id, {
        status: 'success',
        weather: action.weather,
        error: undefined,
      });
    case 'fetchError':
      return updateById(locations, action.id, {
        status: 'error',
        error: action.error,
      });
  }
}

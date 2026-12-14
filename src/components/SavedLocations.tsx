import type { Dispatch } from 'react';
import type { SavedLocation } from '../types';
import type { SavedLocationsAction } from '../utils/savedLocationsReducer';
import { SavedLocationItem } from './SavedLocationItem';

type SavedLocationsProps = {
  locations: SavedLocation[];
  dispatch: Dispatch<SavedLocationsAction>;
};

export function SavedLocations({ locations, dispatch }: SavedLocationsProps) {
  if (locations.length === 0) return <p>No saved locations yet.</p>;

  return (
    <ul>
      {locations.map((location) => (
        <SavedLocationItem key={location.id} location={location} dispatch={dispatch} />
      ))}
    </ul>
  );
}

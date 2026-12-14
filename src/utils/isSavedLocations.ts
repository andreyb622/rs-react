import type { SavedLocation } from '../types';

const UNITS = ['metric', 'imperial'];
const STATUSES = ['idle', 'loading', 'success', 'error'];

function isSavedLocation(value: unknown): value is SavedLocation {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.lat === 'number' &&
    typeof item.long === 'number' &&
    typeof item.unit === 'string' &&
    UNITS.includes(item.unit) &&
    typeof item.status === 'string' &&
    STATUSES.includes(item.status)
  );
}

export function isSavedLocations(value: unknown): value is SavedLocation[] {
  return Array.isArray(value) && value.every((item) => isSavedLocation(item));
}

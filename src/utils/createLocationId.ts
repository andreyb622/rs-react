import type { SearchResult } from '../hooks/useWeather';

export function createLocationId(result: SearchResult): string {
  return `${result.lat}:${result.long}:${result.unit}`;
}

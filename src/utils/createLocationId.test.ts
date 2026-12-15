import type { SearchResult } from '../hooks/useWeather';
import { createLocationId } from './createLocationId';

const result: SearchResult = {
  name: 'Paris',
  lat: 48.85,
  long: 2.35,
  unit: 'metric',
  weather: { temp: 20, code: 1, fetchedAt: 1 },
};

describe('createLocationId', () => {
  it('joins latitude, longitude and unit', () => {
    expect(createLocationId(result)).toBe('48.85:2.35:metric');
  });

  it('differs for another unit', () => {
    expect(createLocationId({ ...result, unit: 'imperial' })).not.toBe(createLocationId(result));
  });

  it('differs for other coordinates', () => {
    expect(createLocationId({ ...result, lat: 1 })).not.toBe(createLocationId(result));
    expect(createLocationId({ ...result, long: 1 })).not.toBe(createLocationId(result));
  });

  it('ignores the name and weather', () => {
    expect(
      createLocationId({
        ...result,
        name: 'Other',
        weather: { temp: -5, code: 71, fetchedAt: 2 },
      }),
    ).toBe(createLocationId(result));
  });
});

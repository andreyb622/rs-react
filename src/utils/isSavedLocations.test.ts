import { isSavedLocations } from './isSavedLocations';

const location = {
  id: '1',
  name: 'Paris',
  lat: 48.85,
  long: 2.35,
  unit: 'metric',
  status: 'success',
};

describe('isSavedLocations', () => {
  it('accepts an empty array', () => {
    expect(isSavedLocations([])).toBe(true);
  });

  it('accepts valid locations', () => {
    expect(isSavedLocations([location, { ...location, id: '2', unit: 'imperial' }])).toBe(true);
  });

  it('accepts a location with optional weather and error', () => {
    const full = {
      ...location,
      status: 'error',
      error: 'boom',
      weather: { temp: 20, code: 1, fetchedAt: 1 },
    };

    expect(isSavedLocations([full])).toBe(true);
  });

  it.each([
    ['null', null],
    ['undefined', undefined],
    ['an object', location],
    ['a string', 'text'],
  ])('rejects %s', (_case, value) => {
    expect(isSavedLocations(value)).toBe(false);
  });

  it.each([
    ['null', null],
    ['a string', 'text'],
    ['a number', 5],
  ])('rejects an array containing %s', (_case, item) => {
    expect(isSavedLocations([location, item])).toBe(false);
  });

  it.each([
    ['id', { id: 1 }],
    ['name', { name: 5 }],
    ['lat', { lat: '48.85' }],
    ['long', { long: '2.35' }],
    ['unit type', { unit: 1 }],
    ['unknown unit', { unit: 'kelvin' }],
    ['status type', { status: 1 }],
    ['unknown status', { status: 'pending' }],
  ])('rejects a location with invalid %s', (_case, changes) => {
    expect(isSavedLocations([{ ...location, ...changes }])).toBe(false);
  });

  it.each(['id', 'name', 'lat', 'long', 'unit', 'status'])(
    'rejects a location without %s',
    (field) => {
      const { [field]: _removed, ...rest } = location as Record<string, unknown>;

      expect(isSavedLocations([rest])).toBe(false);
    },
  );
});

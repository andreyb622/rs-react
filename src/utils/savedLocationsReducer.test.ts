import type { SavedLocation, Weather } from '../types';
import { savedLocationsReducer } from './savedLocationsReducer';

const location: SavedLocation = {
  id: '1',
  name: 'Paris',
  lat: 48.85,
  long: 2.35,
  unit: 'metric',
  status: 'success',
};
const weather: Weather = { temp: 20, code: 1, fetchedAt: 1 };

describe('savedLocationsReducer', () => {
  it('adds a location', () => {
    expect(savedLocationsReducer([], { type: 'add', location })).toEqual([location]);
  });

  it('ignores a duplicate location', () => {
    const state = [location];
    expect(savedLocationsReducer(state, { type: 'add', location })).toBe(state);
  });

  it('removes a location', () => {
    expect(savedLocationsReducer([location], { type: 'remove', id: '1' })).toEqual([]);
  });

  it('moves a location to loading and clears its error on refetch', () => {
    const failed: SavedLocation = {
      ...location,
      status: 'error',
      error: 'boom',
    };
    const [result] = savedLocationsReducer([failed], {
      type: 'refetch',
      id: '1',
    });
    expect(result.status).toBe('loading');
    expect(result.error).toBeUndefined();
  });

  it('stores weather on fetch success', () => {
    const loading: SavedLocation = { ...location, status: 'loading' };
    const [result] = savedLocationsReducer([loading], {
      type: 'fetchSuccess',
      id: '1',
      weather,
    });
    expect(result).toMatchObject({ status: 'success', weather });
  });

  it('stores the message on fetch error', () => {
    const loading: SavedLocation = { ...location, status: 'loading' };
    const [result] = savedLocationsReducer([loading], {
      type: 'fetchError',
      id: '1',
      error: 'boom',
    });
    expect(result).toMatchObject({ status: 'error', error: 'boom' });
  });

  it('clears the previous error on fetch success', () => {
    const failed: SavedLocation = {
      ...location,
      status: 'error',
      error: 'boom',
    };
    const [result] = savedLocationsReducer([failed], {
      type: 'fetchSuccess',
      id: '1',
      weather,
    });
    expect(result.error).toBeUndefined();
  });

  it('leaves the state unchanged for an unknown id', () => {
    const state = [location];
    expect(savedLocationsReducer(state, { type: 'fetchSuccess', id: 'x', weather })).toEqual(state);
    expect(savedLocationsReducer(state, { type: 'fetchError', id: 'x', error: 'e' })).toEqual(
      state,
    );
    expect(savedLocationsReducer(state, { type: 'refetch', id: 'x' })).toEqual(state);
    expect(savedLocationsReducer(state, { type: 'remove', id: 'x' })).toEqual(state);
  });

  it('only changes the targeted location', () => {
    const other: SavedLocation = { ...location, id: '2', name: 'Berlin' };
    const result = savedLocationsReducer([location, other], {
      type: 'fetchError',
      id: '1',
      error: 'boom',
    });
    expect(result[1]).toBe(other);
  });

  it('does not mutate the previous state', () => {
    const state = [location];
    savedLocationsReducer(state, { type: 'refetch', id: '1' });
    expect(state[0].status).toBe('success');
  });
});

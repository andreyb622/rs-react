import { render, screen } from '@testing-library/react';
import type { SavedLocation } from '../types';
import { SavedLocations } from './SavedLocations';

const paris: SavedLocation = {
  id: '1',
  name: 'Paris',
  lat: 48.85,
  long: 2.35,
  unit: 'metric',
  status: 'success',
};
const berlin: SavedLocation = { ...paris, id: '2', name: 'Berlin' };

describe('SavedLocations', () => {
  it('shows a placeholder when there are no locations', () => {
    render(<SavedLocations locations={[]} dispatch={vi.fn()} />);

    expect(screen.getByText('No saved locations yet.')).toBeTruthy();
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('renders an item for every location', () => {
    render(<SavedLocations locations={[paris, berlin]} dispatch={vi.fn()} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Paris')).toBeTruthy();
    expect(screen.getByText('Berlin')).toBeTruthy();
    expect(screen.queryByText('No saved locations yet.')).toBeNull();
  });
});

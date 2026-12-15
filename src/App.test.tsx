import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { getGeocodeCity, getWeather } from './api/weatherApi';
import type { GeocodeCity, SavedLocation, Weather } from './types';

vi.mock('./api/weatherApi');

const geo: GeocodeCity = { lat: 48.85, long: 2.35, name: 'Paris' };
const weather: Weather = { temp: 20, code: 1, fetchedAt: 1 };
const storedLocation: SavedLocation = {
  id: '1:2:metric',
  name: 'Berlin',
  lat: 1,
  long: 2,
  unit: 'metric',
  status: 'success',
  weather,
};

async function searchCity(city: string) {
  await userEvent.type(screen.getByRole('textbox', { name: 'City' }), city);
  await userEvent.click(screen.getByRole('button', { name: 'Search' }));
}

beforeEach(() => {
  localStorage.clear();
  vi.mocked(getGeocodeCity).mockResolvedValue(geo);
  vi.mocked(getWeather).mockResolvedValue(weather);
});

afterEach(() => {
  vi.resetAllMocks();
});

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });

  it('shows the weather card after a search', async () => {
    render(<App />);

    await searchCity('Paris');

    expect(await screen.findByRole('heading', { name: 'Paris' })).toBeTruthy();
    expect(screen.getByText('20°C')).toBeTruthy();
    expect(getGeocodeCity).toHaveBeenCalledWith('Paris', expect.any(AbortSignal));
  });

  it('shows an error when the search fails', async () => {
    vi.mocked(getGeocodeCity).mockRejectedValue(new Error('City "Nowhere" was not found.'));
    render(<App />);

    await searchCity('Nowhere');

    expect(await screen.findByText('City "Nowhere" was not found.')).toBeTruthy();
  });

  it('saves the found location and persists it', async () => {
    render(<App />);
    await searchCity('Paris');

    await userEvent.click(await screen.findByRole('button', { name: 'Save location' }));

    expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Saved' }).disabled).toBe(true);
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem('saved-locations') ?? '[]')).toMatchObject([
      { id: '48.85:2.35:metric', name: 'Paris', unit: 'metric', status: 'success' },
    ]);
  });

  it('shows saved locations from localStorage on start', () => {
    localStorage.setItem('saved-locations', JSON.stringify([storedLocation]));

    render(<App />);

    expect(screen.getByText('Berlin')).toBeTruthy();
    expect(screen.queryByText('No saved locations yet.')).toBeNull();
    expect(getWeather).not.toHaveBeenCalled();
  });

  it('ignores invalid data in localStorage', () => {
    localStorage.setItem('saved-locations', JSON.stringify([{ id: 1 }]));

    render(<App />);

    expect(screen.getByText('No saved locations yet.')).toBeTruthy();
  });

  it('recovers from a render error with Try again', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<App />);
    await searchCity('Paris');

    await userEvent.click(await screen.findByRole('button', { name: 'Throw test error' }));
    expect(screen.getByRole('alert')).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Paris' })).toBeTruthy();
    vi.restoreAllMocks();
  });
});

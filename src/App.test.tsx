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
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { SearchResult } from '../hooks/useWeather';
import { WeatherCard } from './WeatherCard';

const result: SearchResult = {
  name: 'Paris',
  lat: 48.85,
  long: 2.35,
  unit: 'metric',
  weather: { temp: 20, code: 1, fetchedAt: 1 },
};

describe('WeatherCard', () => {
  it('shows the city name and the temperature in metric', () => {
    render(<WeatherCard result={result} isSaved={false} onSave={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'Paris' })).toBeTruthy();
    expect(screen.getByText('20°C')).toBeTruthy();
  });

  it('shows the temperature in imperial', () => {
    render(
      <WeatherCard result={{ ...result, unit: 'imperial' }} isSaved={false} onSave={vi.fn()} />,
    );

    expect(screen.getByText('68°F')).toBeTruthy();
  });

  it('calls onSave when the location is not saved', async () => {
    const onSave = vi.fn();
    render(<WeatherCard result={result} isSaved={false} onSave={onSave} />);

    await userEvent.click(screen.getByRole('button', { name: 'Save location' }));

    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it('disables the Saved button for a saved location', async () => {
    const onSave = vi.fn();
    render(<WeatherCard result={result} isSaved onSave={onSave} />);

    const button = screen.getByRole<HTMLButtonElement>('button', { name: 'Saved' });
    await userEvent.click(button);

    expect(button.disabled).toBe(true);
    expect(onSave).not.toHaveBeenCalled();
  });
});

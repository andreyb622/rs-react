import type { SearchResult } from '../hooks/useWeather';
import { formatTemperature } from '../utils/formatTemperature';

type WeatherCardProps = {
  result: SearchResult;
  isSaved: boolean;
  onSave: () => void;
};

export function WeatherCard({ result, isSaved, onSave }: WeatherCardProps) {
  return (
    <article className="weather-card">
      <h2>{result.name}</h2>
      <p>{formatTemperature(result.weather.temp, result.unit)} </p>
      <button type="button" onClick={onSave} disabled={isSaved}>
        {isSaved ? 'Saved' : 'Save location'}
      </button>
    </article>
  );
}

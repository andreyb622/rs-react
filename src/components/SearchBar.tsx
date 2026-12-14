import { useState, type SubmitEvent } from 'react';
import type { SearchQuery, Unit } from '../types';

type SearchBarProps = {
  onSearch: (query: SearchQuery) => void;
};

export function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<Unit>('metric');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedCity = city.trim();
    if (!trimmedCity) return;
    onSearch({ city: trimmedCity, unit });
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        aria-label="City"
        placeholder="Enter a city"
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />
      <select
        aria-label="Units"
        value={unit}
        onChange={(event) => setUnit(event.target.value as Unit)}
      >
        <option value="metric">metric (°C)</option>
        <option value="imperial">imperial (°F)</option>
      </select>
      <button type="submit">Search</button>
    </form>
  );
}

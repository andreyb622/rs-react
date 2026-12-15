export type Unit = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export type GeocodeCity = {
  lat: number;
  long: number;
  name: string;
};

export type Weather = {
  temp: number;
  fetchedAt: number;
  code: number;
};

export type SearchQuery = {
  unit: Unit;
  city: string;
};

export type WeatherQuery = {
  lat: number;
  long: number;
};

export type SavedLocation = GeocodeCity & {
  id: string;
  unit: Unit;
  weather?: Weather;
  status: Status;
  error?: string;
};

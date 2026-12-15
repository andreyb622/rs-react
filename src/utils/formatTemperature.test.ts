import { formatTemperature } from './formatTemperature';

describe('formatTemperature', () => {
  it.each([
    [20, '20°C'],
    [20.4, '20°C'],
    [20.5, '21°C'],
    [-3.6, '-4°C'],
    [0, '0°C'],
  ])('formats %s as %s in metric', (tempC, expected) => {
    expect(formatTemperature(tempC, 'metric')).toBe(expected);
  });

  it.each([
    [0, '32°F'],
    [100, '212°F'],
    [-40, '-40°F'],
    [20.4, '69°F'],
    [0.1, '32°F'],
  ])('formats %s as %s in imperial', (tempC, expected) => {
    expect(formatTemperature(tempC, 'imperial')).toBe(expected);
  });
});

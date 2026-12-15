import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('uses metric units by default', () => {
    render(<SearchBar onSearch={vi.fn()} />);

    expect(screen.getByRole<HTMLSelectElement>('combobox', { name: 'Units' }).value).toBe('metric');
  });

  it('searches with the entered city and the default unit', async () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), 'Paris');
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith({ city: 'Paris', unit: 'metric' });
  });

  it('searches with the selected unit', async () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), 'Paris');
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Units' }), 'imperial');
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith({ city: 'Paris', unit: 'imperial' });
  });

  it('trims the city', async () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), '  New York  ');
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith({ city: 'New York', unit: 'metric' });
  });

  it('submits with Enter', async () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    await userEvent.type(screen.getByRole('textbox', { name: 'City' }), 'Paris{Enter}');

    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['empty', ''],
    ['blank', '   '],
  ])('does not search when the city is %s', async (_case, text) => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    if (text) await userEvent.type(screen.getByRole('textbox', { name: 'City' }), text);
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).not.toHaveBeenCalled();
  });
});

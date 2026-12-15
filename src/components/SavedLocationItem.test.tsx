import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getWeather } from '../api/weatherApi';
import type { SavedLocation, Weather } from '../types';
import { SavedLocationItem } from './SavedLocationItem';

vi.mock('../api/weatherApi');

const weather: Weather = { temp: 20, code: 1, fetchedAt: 1 };
const location: SavedLocation = {
  id: '1',
  name: 'Paris',
  lat: 48.85,
  long: 2.35,
  unit: 'metric',
  status: 'success',
};

function renderItem(changes: Partial<SavedLocation> = {}) {
  const dispatch = vi.fn();
  const view = render(
    <ul>
      <SavedLocationItem location={{ ...location, ...changes }} dispatch={dispatch} />
    </ul>,
  );
  return { dispatch, ...view };
}

afterEach(() => {
  vi.resetAllMocks();
});

describe('SavedLocationItem', () => {
  describe('rendering', () => {
    it('shows the location name', () => {
      renderItem();

      expect(screen.getByText('Paris')).toBeTruthy();
    });

    it('shows the temperature in metric', () => {
      renderItem({ weather });

      expect(screen.getByText('20°C')).toBeTruthy();
    });

    it('shows the temperature in imperial', () => {
      renderItem({ weather, unit: 'imperial' });

      expect(screen.getByText('68°F')).toBeTruthy();
    });

    it('shows no temperature without weather', () => {
      renderItem();

      expect(screen.queryByText(/°/)).toBeNull();
    });

    it('shows a loading message and disables refetch while loading', () => {
      vi.mocked(getWeather).mockReturnValue(new Promise(() => {}));

      renderItem({ status: 'loading' });

      expect(screen.getByText('Loading...')).toBeTruthy();
      expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Refetch' }).disabled).toBe(
        true,
      );
    });

    it('shows the error message', () => {
      renderItem({ status: 'error', error: 'boom' });

      expect(screen.getByText('boom')).toBeTruthy();
    });

    it('shows neither loading nor error on success', () => {
      renderItem({ weather });

      expect(screen.queryByText('Loading...')).toBeNull();
      expect(screen.queryByText('boom')).toBeNull();
      expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Refetch' }).disabled).toBe(
        false,
      );
    });
  });

  describe('buttons', () => {
    it('dispatches refetch', async () => {
      const { dispatch } = renderItem();

      await userEvent.click(screen.getByRole('button', { name: 'Refetch' }));

      expect(dispatch).toHaveBeenCalledWith({ type: 'refetch', id: '1' });
    });

    it('dispatches remove', async () => {
      const { dispatch } = renderItem();

      await userEvent.click(screen.getByRole('button', { name: 'Remove' }));

      expect(dispatch).toHaveBeenCalledWith({ type: 'remove', id: '1' });
    });
  });

  describe('loading', () => {
    it('fetches weather and dispatches success', async () => {
      vi.mocked(getWeather).mockResolvedValue(weather);

      const { dispatch } = renderItem({ status: 'loading' });

      await waitFor(() =>
        expect(dispatch).toHaveBeenCalledWith({ type: 'fetchSuccess', id: '1', weather }),
      );
      expect(getWeather).toHaveBeenCalledWith({ lat: 48.85, long: 2.35 }, expect.any(AbortSignal));
    });

    it('dispatches the error message when the request fails', async () => {
      vi.mocked(getWeather).mockRejectedValue(new Error('HTTP 500'));

      const { dispatch } = renderItem({ status: 'loading' });

      await waitFor(() =>
        expect(dispatch).toHaveBeenCalledWith({ type: 'fetchError', id: '1', error: 'HTTP 500' }),
      );
    });

    it('dispatches a fallback message when a non-Error is thrown', async () => {
      vi.mocked(getWeather).mockRejectedValue('boom');

      const { dispatch } = renderItem({ status: 'loading' });

      await waitFor(() =>
        expect(dispatch).toHaveBeenCalledWith({
          type: 'fetchError',
          id: '1',
          error: 'Something went wrong.',
        }),
      );
    });

    it('does not fetch when the status is not loading', () => {
      renderItem({ status: 'success' });

      expect(getWeather).not.toHaveBeenCalled();
    });

    it('aborts the request and ignores its late error on unmount', async () => {
      let rejectRequest!: (error: Error) => void;
      let requestSignal: AbortSignal | undefined;
      vi.mocked(getWeather).mockImplementation((_query, signal) => {
        requestSignal = signal;
        return new Promise((_resolve, reject) => {
          rejectRequest = reject;
        });
      });

      const { dispatch, unmount } = renderItem({ status: 'loading' });
      unmount();
      rejectRequest(new Error('aborted'));
      await Promise.resolve();

      expect(requestSignal?.aborted).toBe(true);
      expect(dispatch).not.toHaveBeenCalled();
    });
  });
});

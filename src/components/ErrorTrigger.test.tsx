import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ErrorBoundary } from './ErrorBoundary';
import { ErrorTrigger } from './ErrorTrigger';

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('ErrorTrigger', () => {
  it('renders the trigger button', () => {
    render(<ErrorTrigger />);

    expect(screen.getByRole('button', { name: 'Throw test error' })).toBeTruthy();
  });

  it('throws a test error on click', async () => {
    render(
      <ErrorBoundary>
        <ErrorTrigger />
      </ErrorBoundary>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Throw test error' }));

    expect(screen.getByRole('alert')).toBeTruthy();
    expect(console.error).toHaveBeenCalledWith(
      'ErrorBoundary caught an error:',
      expect.objectContaining({ message: 'Test error from ErrorTrigger' }),
      expect.any(String),
    );
  });
});

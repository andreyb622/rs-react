import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { ErrorBoundary } from './ErrorBoundary';

function Thrower(): null {
  throw new Error('boom');
}

function ToggleThrower() {
  const [shouldThrow, setShouldThrow] = useState(false);
  if (shouldThrow) throw new Error('boom');
  return (
    <button type="button" onClick={() => setShouldThrow(true)}>
      Break
    </button>
  );
}

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('ErrorBoundary', () => {
  it('renders children when nothing throws', () => {
    render(
      <ErrorBoundary>
        <p>content</p>
      </ErrorBoundary>,
    );

    expect(screen.getByText('content')).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('shows a fallback and logs the error when a child throws', () => {
    render(
      <ErrorBoundary>
        <Thrower />
      </ErrorBoundary>,
    );

    expect(screen.getByRole('alert').textContent).toContain('Something went wrong.');
    expect(console.error).toHaveBeenCalledWith(
      'ErrorBoundary caught an error:',
      expect.objectContaining({ message: 'boom' }),
      expect.any(String),
    );
  });

  it('renders children again after Try again', async () => {
    render(
      <ErrorBoundary>
        <ToggleThrower />
      </ErrorBoundary>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Break' }));
    expect(screen.getByRole('alert')).toBeTruthy();

    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByRole('button', { name: 'Break' })).toBeTruthy();
  });
});

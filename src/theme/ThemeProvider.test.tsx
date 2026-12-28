import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeToggle } from '../components/ThemeToggle.tsx';
import { ThemeProvider } from './ThemeProvider.tsx';

describe('ThemeProvider', () => {
  it('starts light and switches the theme both ways', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');

    await user.click(screen.getByRole('button', { name: 'Dark theme' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    await user.click(screen.getByRole('button', { name: 'Light theme' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });

  it('throws when the toggle is rendered without the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<ThemeToggle />)).toThrow('inside ThemeProvider');

    vi.restoreAllMocks();
  });
});

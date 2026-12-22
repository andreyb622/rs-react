import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { router } from '.';

const rick = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: 'Clone',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Citadel', url: '' },
  image: 'rick.png',
  episode: ['1', '2'],
  url: '',
  created: '',
};

const fetchMock = vi.hoisted(() => {
  const mock = vi.fn<typeof fetch>();
  vi.stubGlobal('fetch', mock);
  return mock;
});

function respond(results = [rick]) {
  fetchMock.mockImplementation((input) => {
    const url = String(input);
    const page = Number(new URL(url).searchParams.get('page'));
    const list = {
      info: {
        count: 2,
        pages: 2,
        next: page < 2 ? 'next' : null,
        prev: page > 1 ? 'prev' : null,
      },
      results,
    };
    return Promise.resolve(Response.json(url.endsWith('/1') ? rick : list));
  });
}

function renderAt(path: string) {
  const memoryRouter = createMemoryRouter(router.routes, {
    initialEntries: [path],
  });
  render(<RouterProvider router={memoryRouter} />);
  return memoryRouter;
}

describe('routing', () => {
  beforeEach(() => respond());

  it('redirects the root to the first page of the list', async () => {
    const memoryRouter = renderAt('/');

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('Page 1 from 2')).toBeInTheDocument();
    expect(memoryRouter.state.location.search).toBe('?page=1');
  });

  it('switches pages with Next and Back', async () => {
    const user = userEvent.setup();
    renderAt('/characters?page=1');

    await user.click(await screen.findByRole('button', { name: 'Next' }));
    expect(await screen.findByText('Page 2 from 2')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(await screen.findByText('Page 1 from 2')).toBeInTheDocument();
  });

  it('opens and closes the details panel', async () => {
    const user = userEvent.setup();
    renderAt('/characters?page=1');

    await user.click(await screen.findByRole('link', { name: /Rick Sanchez/u }));
    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText('Subview: Clone')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: '✕' }));
    expect(screen.queryByRole('heading', { name: 'Rick Sanchez' })).not.toBeInTheDocument();
  });
});

describe('search and static pages', () => {
  beforeEach(() => respond());

  it('searches and resets the search', async () => {
    const user = userEvent.setup();
    renderAt('/characters?page=1');

    await user.type(await screen.findByPlaceholderText('Search...'), 'rick');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    await user.click(await screen.findByRole('button', { name: 'Reset' }));

    expect(screen.getByPlaceholderText('Search...')).toHaveValue('');
  });

  it('reports an empty search result', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 404 }));
    renderAt('/characters?page=1&name=zzz');

    expect(await screen.findByText(/No characters found/u)).toBeInTheDocument();
  });

  it('shows the error page when the request fails', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));
    renderAt('/characters?page=1');

    expect(await screen.findByRole('link', { name: 'Go to home' })).toBeInTheDocument();
  });

  it('shows the About page', async () => {
    renderAt('/about');

    expect(await screen.findByRole('link', { name: 'RS React course' })).toBeInTheDocument();
  });

  it('shows the 404 page for an unknown address', async () => {
    renderAt('/unknown');

    expect(await screen.findByRole('link', { name: 'Go to home' })).toBeInTheDocument();
  });
});

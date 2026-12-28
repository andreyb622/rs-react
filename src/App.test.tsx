import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { fetchProducts } from './api/products.ts';
import { App } from './App.tsx';
import { useCartStore } from './store/cartStore.ts';
import { useProductsStore } from './store/productsStore.ts';
import type { Product } from './types.ts';

vi.mock('./api/products.ts', () => ({ fetchProducts: vi.fn() }));

const product: Product = {
  id: 1,
  title: 'Backpack',
  price: 10,
  description: 'Everyday backpack',
  category: "men's clothing",
  image: 'backpack.png',
  rating: { rate: 3.9, count: 120 },
};

const fetchMock = vi.mocked(fetchProducts);
const quantity = () => screen.getByRole('status', { name: 'Quantity of Backpack' });

const renderApp = (path = '/') => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  return userEvent.setup();
};

beforeEach(() => {
  fetchMock.mockReset().mockResolvedValue([product]);
  useProductsStore.setState(useProductsStore.getInitialState(), true);
  useCartStore.setState(useCartStore.getInitialState(), true);
  localStorage.clear();
});

describe('App products', () => {
  it('shows an error and retries', async () => {
    fetchMock.mockRejectedValueOnce(new Error('Network down'));
    const user = renderApp();

    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    await user.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByRole('heading', { name: 'Backpack' })).toBeInTheDocument();
  });

  it('shows the not found page for an unknown address', () => {
    renderApp('/missing');

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});

describe('App cart', () => {
  it('adds a product on / and shows quantity 1 on /cart', async () => {
    const user = renderApp();

    await user.click(await screen.findByRole('button', { name: 'Add to cart: Backpack' }));
    await user.click(screen.getByRole('link', { name: /^cart:/iu }));

    expect(screen.getByRole('status', { name: 'Quantity of Backpack' })).toHaveTextContent('1');
  });

  it('lists the stored items with their quantities', async () => {
    useCartStore.setState({ items: [{ id: 1, quantity: 2 }] });
    renderApp('/cart');

    expect(await screen.findByText('Backpack')).toBeInTheDocument();
    expect(screen.getByRole('status', { name: 'Quantity of Backpack' })).toHaveTextContent('2');
  });
});

describe('App cart controls', () => {
  it('increases, decreases and removes on /cart', async () => {
    useCartStore.setState({ items: [{ id: 1, quantity: 1 }] });
    const user = renderApp('/cart');
    const click = (name: string) => user.click(screen.getByRole('button', { name }));

    await screen.findByText('Backpack');
    await click('Increase quantity of Backpack');
    expect(quantity()).toHaveTextContent('2');

    await click('Decrease quantity of Backpack');
    expect(quantity()).toHaveTextContent('1');

    await click('Remove Backpack');
    expect(screen.getByText(/your cart is empty/iu)).toBeInTheDocument();
  });

  it('removes the item on decrease from 1', async () => {
    useCartStore.setState({ items: [{ id: 1, quantity: 1 }] });
    const user = renderApp('/cart');

    await user.click(
      await screen.findByRole('button', {
        name: 'Decrease quantity of Backpack',
      }),
    );

    expect(screen.getByText(/your cart is empty/iu)).toBeInTheDocument();
  });
});

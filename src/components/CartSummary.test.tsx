import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { useCartStore } from '../store/cartStore.ts';
import { useProductsStore } from '../store/productsStore.ts';
import type { Product, ProductsStatus } from '../types.ts';
import { CartSummary } from './CartSummary.tsx';

const product: Product = {
  id: 1,
  title: 'Backpack',
  price: 10,
  description: 'Everyday backpack',
  category: "men's clothing",
  image: 'backpack.png',
  rating: { rate: 3.9, count: 120 },
};

const renderSummary = (status: ProductsStatus) => {
  useProductsStore.setState({ status, products: status === 'success' ? [product] : [] });
  render(
    <MemoryRouter>
      <CartSummary />
    </MemoryRouter>,
  );
};

const link = () => screen.getByRole('link');

beforeEach(() => {
  useProductsStore.setState(useProductsStore.getInitialState(), true);
  useCartStore.setState({ items: [{ id: 1, quantity: 3 }] });
});

describe('CartSummary', () => {
  it('shows the item count and that the total is being calculated', () => {
    renderSummary('loading');

    expect(link()).toHaveTextContent('Cart: 3 · calculating…');
    expect(link()).toHaveAttribute('href', '/cart');
  });

  it('shows the total when prices are loaded', () => {
    renderSummary('success');

    expect(link()).toHaveTextContent('Cart: 3 · $30.00');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('says prices are unavailable and retries', async () => {
    const loadProducts = vi.fn();
    useProductsStore.setState({ loadProducts });
    renderSummary('error');

    expect(link()).toHaveTextContent('Cart: 3 · prices unavailable');
    await userEvent.click(screen.getByRole('button', { name: 'Retry loading prices' }));

    expect(loadProducts).toHaveBeenCalledTimes(1);
  });
});

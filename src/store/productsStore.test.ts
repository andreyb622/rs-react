import { fetchProducts } from '../api/products.ts';
import type { Product } from '../types.ts';
import { useProductsStore } from './productsStore.ts';

vi.mock('../api/products.ts', () => ({ fetchProducts: vi.fn() }));

const product: Product = {
  id: 1,
  title: 'Backpack',
  price: 109.95,
  description: 'Everyday backpack',
  category: "men's clothing",
  image: 'backpack.png',
  rating: { rate: 3.9, count: 120 },
};

const fetchMock = vi.mocked(fetchProducts);
const load = () => useProductsStore.getState().loadProducts();

beforeEach(() => {
  fetchMock.mockReset();
  useProductsStore.setState(useProductsStore.getInitialState(), true);
});

describe('useProductsStore', () => {
  it('loads products', async () => {
    fetchMock.mockResolvedValue([product]);

    await load();

    expect(useProductsStore.getState()).toMatchObject({
      products: [product],
      status: 'success',
      error: null,
    });
  });

  it('does not request again while loading or after success', async () => {
    fetchMock.mockResolvedValue([product]);

    await Promise.all([load(), load()]);
    await load();

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

describe('useProductsStore errors', () => {
  it('stores the message of an Error', async () => {
    fetchMock.mockRejectedValue(new Error('Network down'));

    await load();

    expect(useProductsStore.getState()).toMatchObject({
      status: 'error',
      error: 'Network down',
    });
  });

  it('stores a fallback message when the thrown value is not an Error', async () => {
    fetchMock.mockRejectedValue('boom');

    await load();

    expect(useProductsStore.getState()).toMatchObject({
      status: 'error',
      error: 'Unknown error',
    });
  });

  it('retries after an error and clears it', async () => {
    fetchMock.mockRejectedValueOnce(new Error('Network down')).mockResolvedValue([product]);

    await load();
    await load();

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(useProductsStore.getState()).toMatchObject({
      status: 'success',
      error: null,
    });
  });
});

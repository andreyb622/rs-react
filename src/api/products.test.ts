import { fetchProducts } from './products.ts';

const product = {
  id: 1,
  title: 'Backpack',
  price: 109.95,
  description: 'Everyday backpack',
  category: "men's clothing",
  image: 'backpack.png',
  rating: { rate: 3.9, count: 120 },
};

const mockFetch = (body: unknown, status = 200) => {
  const fetchMock = vi.fn().mockResolvedValue(Response.json(body, { status }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
};

describe('fetchProducts', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns products from the API', async () => {
    const fetchMock = mockFetch([product]);

    await expect(fetchProducts()).resolves.toEqual([product]);
    expect(fetchMock).toHaveBeenCalledWith('https://fakestoreapi.com/products');
  });

  it('throws when the response is not ok', async () => {
    mockFetch([product], 500);

    await expect(fetchProducts()).rejects.toThrow('HTTP 500');
  });

  it('throws when the body is not an array', async () => {
    mockFetch({ products: [product] });

    await expect(fetchProducts()).rejects.toThrow('unexpected response shape');
  });

  it('throws when one of the items is invalid', async () => {
    mockFetch([product, { ...product, price: '109.95' }]);

    await expect(fetchProducts()).rejects.toThrow('unexpected response shape');
  });

  it('throws when the rating is invalid', async () => {
    mockFetch([{ ...product, rating: { rate: 3.9 } }]);

    await expect(fetchProducts()).rejects.toThrow('unexpected response shape');
  });

  it('passes a network error through', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    await expect(fetchProducts()).rejects.toThrow('Failed to fetch');
  });

  it('throws when the body is not JSON', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('<html></html>')));

    await expect(fetchProducts()).rejects.toThrow(SyntaxError);
  });
});

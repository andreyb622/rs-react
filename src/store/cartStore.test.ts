import { useCartStore } from './cartStore.ts';

const cart = () => useCartStore.getState();

const rehydrate = async (stored: string) => {
  localStorage.setItem('cart', stored);
  await useCartStore.persist.rehydrate();
};

beforeEach(() => {
  useCartStore.setState(useCartStore.getInitialState(), true);
  localStorage.clear();
});

describe('useCartStore actions', () => {
  it('adds a new item and increments an existing one', () => {
    cart().addItem(1);
    cart().addItem(2);
    cart().addItem(1);

    expect(cart().items).toEqual([
      { id: 1, quantity: 2 },
      { id: 2, quantity: 1 },
    ]);
  });

  it('sets the quantity', () => {
    cart().addItem(1);
    cart().setQuantity(1, 5);

    expect(cart().items).toEqual([{ id: 1, quantity: 5 }]);
  });

  it('removes the item when the quantity reaches zero', () => {
    cart().addItem(1);
    cart().setQuantity(1, 0);

    expect(cart().items).toEqual([]);
  });

  it('removes only the given item', () => {
    cart().addItem(1);
    cart().addItem(2);
    cart().removeItem(1);

    expect(cart().items).toEqual([{ id: 2, quantity: 1 }]);
  });
});

describe('useCartStore persistence', () => {
  it('saves only the items', () => {
    cart().addItem(1);

    expect(JSON.parse(localStorage.getItem('cart') ?? '')).toEqual({
      state: { items: [{ id: 1, quantity: 1 }] },
      version: 0,
    });
  });

  it('restores saved items', async () => {
    await rehydrate('{"state":{"items":[{"id":3,"quantity":2}]},"version":0}');

    expect(cart().items).toEqual([{ id: 3, quantity: 2 }]);
  });

  it.each([
    'not json',
    '{"state":{"items":"abc"},"version":0}',
    '{"state":{"items":[{"id":1,"quantity":0}]},"version":0}',
  ])('keeps the cart empty for stored %s', async (stored) => {
    await rehydrate(stored);

    expect(cart().items).toEqual([]);
  });
});

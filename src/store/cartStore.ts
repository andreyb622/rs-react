import { create, type StateCreator } from 'zustand';
import { persist, type PersistOptions } from 'zustand/middleware';
import type { CartItem, CartState } from '../types.ts';
import { isRecord } from '../utils/isRecord.ts';

const isCartItem = (value: unknown): value is CartItem =>
  isRecord(value) &&
  typeof value.id === 'number' &&
  typeof value.quantity === 'number' &&
  Number.isInteger(value.quantity) &&
  value.quantity > 0;

const readItems = (stored: unknown): CartItem[] =>
  isRecord(stored) && Array.isArray(stored.items) && stored.items.every((item) => isCartItem(item))
    ? stored.items
    : [];

const createCart: StateCreator<CartState> = (set, get) => ({
  items: [],
  addItem: (id) => {
    const { items, setQuantity } = get();
    const item = items.find((cartItem) => cartItem.id === id);
    if (item) {
      setQuantity(id, item.quantity + 1);
      return;
    }

    set({ items: [...items, { id, quantity: 1 }] });
  },
  setQuantity: (id, quantity) => {
    if (!Number.isInteger(quantity)) {
      return;
    }

    if (quantity <= 0) {
      get().removeItem(id);
      return;
    }

    set(({ items }) => ({
      items: items.map((item) => (item.id === id ? { ...item, quantity } : item)),
    }));
  },
  removeItem: (id) => {
    set(({ items }) => ({ items: items.filter((item) => item.id !== id) }));
  },
});

const persistOptions: PersistOptions<CartState, Pick<CartState, 'items'>> = {
  name: 'cart',
  partialize: ({ items }) => ({ items }),
  merge: (stored, current) => ({ ...current, items: readItems(stored) }),
};

export const useCartStore = create<CartState>()(persist(createCart, persistOptions));

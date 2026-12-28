import { create } from 'zustand';
import { fetchProducts } from '../api/products.ts';
import type { ProductsState } from '../types.ts';

export const useProductsStore = create<ProductsState>()((set, get) => ({
  products: [],
  status: 'idle',
  error: null,
  loadProducts: async () => {
    const { status } = get();
    if (status === 'loading' || status === 'success') {
      return;
    }

    set({ status: 'loading', error: null });
    try {
      const products = await fetchProducts();
      set({ products, status: 'success' });
    } catch (error) {
      set({
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  },
}));

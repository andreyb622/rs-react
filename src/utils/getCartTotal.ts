import type { CartItem, Product } from '../types.ts';

export const getCartTotal = (items: CartItem[], products: Product[]): number =>
  items.reduce((total, { id, quantity }) => {
    const product = products.find((candidate) => candidate.id === id);
    return product ? total + product.price * quantity : total;
  }, 0);

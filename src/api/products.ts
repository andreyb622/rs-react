import type { Product, Rating } from '../types';
import { isRecord } from '../utils/isRecord';

const PRODUCTS_URL = 'https://fakestoreapi.com/products';

const isRating = (value: unknown): value is Rating =>
  isRecord(value) && typeof value.rate === 'number' && typeof value.count === 'number';

const isProduct = (value: unknown): value is Product =>
  isRecord(value) &&
  typeof value.id === 'number' &&
  typeof value.title === 'string' &&
  typeof value.price === 'number' &&
  typeof value.description === 'string' &&
  typeof value.category === 'string' &&
  typeof value.image === 'string' &&
  isRating(value.rating);

const isProductList = (value: unknown): value is Product[] =>
  Array.isArray(value) && value.every((item) => isProduct(item));

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(PRODUCTS_URL);
  if (!response.ok) {
    throw new Error(`Failed to load products: HTTP ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!isProductList(data)) {
    throw new Error('Failed to load products: unexpected response shape');
  }

  return data;
}

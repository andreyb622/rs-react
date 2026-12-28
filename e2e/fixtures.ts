import { test as base } from '@playwright/test';

const createProduct = (id: number, title: string, price: number) => ({
  id,
  title,
  price,
  description: `${title} description`,
  category: 'test',
  image: `https://fakestoreapi.com/img/${id}.png`,
  rating: { rate: 4, count: 10 },
});

const products = [
  createProduct(1, 'Backpack', 10),
  createProduct(2, 'Jacket', 25),
  createProduct(3, 'Ring', 7.5),
];

export const test = base.extend({
  page: async ({ page }, provide) => {
    await page.route('https://fakestoreapi.com/**', (route) =>
      route.request().url().endsWith('/products')
        ? route.fulfill({ json: products })
        : route.fulfill({ status: 404 }),
    );
    await provide(page);
  },
});

export { expect } from '@playwright/test';

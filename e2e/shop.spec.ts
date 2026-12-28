import { expect, test } from './fixtures.ts';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('adds products to the cart', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to cart: Backpack' }).click();
  await page.getByRole('button', { name: 'Add to cart: Jacket' }).click();
  await page.getByRole('link', { name: /^cart:/iu }).click();

  await expect(page.getByRole('status', { name: 'Quantity of Backpack' })).toHaveText('1');
  await expect(page.getByRole('status', { name: 'Quantity of Jacket' })).toHaveText('1');
  await expect(page.getByRole('link', { name: 'Cart: 2 · $35.00' })).toBeVisible();
});

test('changes the quantity and removes the item', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to cart: Backpack' }).click();
  await page.getByRole('link', { name: /^cart:/iu }).click();

  await page.getByRole('button', { name: 'Increase quantity of Backpack' }).click();
  await expect(page.getByRole('link', { name: 'Cart: 2 · $20.00' })).toBeVisible();

  await page.getByRole('button', { name: 'Decrease quantity of Backpack' }).click();
  await expect(page.getByRole('link', { name: 'Cart: 1 · $10.00' })).toBeVisible();

  await page.getByRole('button', { name: 'Remove Backpack' }).click();
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
});

test('keeps the cart across navigation and reload', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to cart: Ring' }).click();
  await page.getByRole('link', { name: /^cart:/iu }).click();
  await page.getByRole('link', { name: 'Products' }).click();
  await expect(page.getByRole('link', { name: 'Cart: 1 · $7.50' })).toBeVisible();

  await page.reload();
  await page.getByRole('link', { name: /^cart:/iu }).click();
  await expect(page.getByRole('status', { name: 'Quantity of Ring' })).toHaveText('1');
});

test('toggles the theme and keeps it across navigation', async ({ page }) => {
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: 'Dark theme' }).click();
  await page.getByRole('link', { name: /^cart:/iu }).click();
  await expect(root).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('button', { name: 'Light theme' }).click();
  await expect(root).toHaveAttribute('data-theme', 'light');
});

import { expect, test } from './fixtures.ts';

test('app loads and shows the products heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
});

import { expect, test } from '@playwright/test';

test('paginates the list', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(/Page 1 from/u)).toBeVisible();

  await page.getByRole('button', { name: 'Next' }).click();

  await expect(page).toHaveURL('/characters?page=2');
  await expect(page.getByText(/Page 2 from/u)).toBeVisible();
});

test('opens and closes the details', async ({ page }) => {
  await page.goto('/characters?page=1');

  await page.getByRole('link', { name: /Rick Sanchez/u }).click();
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  await page.getByRole('link', { name: '✕' }).click();
  await expect(page).toHaveURL('/characters?page=1');
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeHidden();
});

test('searches by name', async ({ page }) => {
  await page.goto('/characters?page=1');

  await page.getByPlaceholder('Search...').fill('rick');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL('/characters?name=rick&page=1');
  await expect(page.getByRole('link', { name: /Rick Sanchez/u })).toBeVisible();
});

test('shows the 404 page for an unknown address', async ({ page }) => {
  await page.goto('/unknown');

  await expect(page.getByRole('link', { name: 'Go to home' })).toBeVisible();
});

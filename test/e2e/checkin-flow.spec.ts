import { test, expect } from '@playwright/test';

test('full happy path from Welcome to Success', async ({ page }) => {
  // 1) Welcome
  await page.goto('/'); // baseURL applied from config
  await expect(page.getByText('Welcome — Self Check-In')).toBeVisible();
  await page.getByRole('button', { name: 'Start' }).click();

  // 2) Lookup
  await expect(page.getByText('Reservation Lookup')).toBeVisible();
  await page.getByLabel('Last name').fill('Sethi');
  await page.getByLabel('Check-in date (YYYY-MM-DD)').fill('2025-10-17');
  await page.getByRole('button', { name: 'Continue' }).click();

  // 3) ID Verify
  await expect(page.getByText('Verify Your ID')).toBeVisible();
  await page.getByRole('button', { name: 'ID Verified — Continue' }).click();

  // 4) Payment
  await expect(page.getByText('Payment Authorization')).toBeVisible();
  await page.getByRole('button', { name: 'Choose Room Type' }).click();

  // 5) Room Type
  await expect(page.getByText('Select Room Type')).toBeVisible();
  await page.getByRole('button', { name: 'Double' }).click();

  // 6) Assigning
  await expect(page.getByText('Assigning Your Room…')).toBeVisible();

  // 7) Success
  await expect(page.getByText('Check-In Complete')).toBeVisible();
});

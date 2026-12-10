// @ts-check
import { test, expect } from '@playwright/test';

test('DemoQA homepage shows its main sections', async ({ page }) => {
  await page.goto('https://demoqa.com/');

  await expect(page.getByRole('link', { name: 'Elements' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Forms' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Alerts, Frame & Windows' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Widgets' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Interactions' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Book Store Application' })).toBeVisible();
});

import { test, expect } from '@playwright/test';

test('login valid', async ({ page }) => {
  await page.goto('https://portal.mediassist.in/Home.aspx');
  await page.getByRole('textbox', { name: 'Username :' }).click();
  await page.getByRole('textbox', { name: 'Username :' }).fill('704990@sapiens');
  await page.getByRole('textbox', { name: 'Username :' }).click();
  await page.getByRole('textbox', { name: 'Username :' }).click();
  await page.getByRole('textbox', { name: 'Username :' }).fill('704990@');
  await page.getByRole('textbox', { name: 'Username :' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username :' }).fill('704990@S');
  await page.getByRole('textbox', { name: 'Username :' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username :' }).fill('704990@Sapiens');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Password :' }).click();
  await page.getByRole('textbox', { name: 'Password :' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password :' }).fill('S');
  await page.getByRole('textbox', { name: 'Password :' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password :' }).fill('Shru@1234');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button').click();
  await expect(page.locator('div').filter({ hasText: 'Health bites' }).nth(4)).toBeVisible();
  await page.getByRole('link', { name: ' Search hospitals' }).click();
});

test('login invalid', async ({ page }) => {
  await page.goto('https://portal.mediassist.in/Home.aspx');
  await page.getByRole('textbox', { name: 'Username :' }).click();
  await page.getByRole('textbox', { name: 'Username :' }).fill('704990@');
  await page.getByRole('textbox', { name: 'Username :' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username :' }).fill('704990@S');
  await page.getByRole('textbox', { name: 'Username :' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username :' }).fill('704990@Sapiens');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Password :' }).click();
  await page.getByRole('textbox', { name: 'Password :' }).fill('rjjkk');
  await page.getByRole('button', { name: 'Sign in' }).click();
});
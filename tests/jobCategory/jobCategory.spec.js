import { test, expect } from '@playwright/test';
import jobCategoryData from '../../testdata/jobCategory.json';

test('creates a job category using JSON test data', async ({ page }) => {
  const categoryName = `${jobCategoryData.namePrefix} ${Date.now()}`;

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill(jobCategoryData.username);
  await page.getByRole('textbox', { name: 'Password' }).fill(jobCategoryData.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('navigation', { name: 'Topbar Menu' })
    .getByText('Job', { exact: true })
    .click();
  await page.getByRole('menuitem', { name: 'Job Categories' }).click();
  await expect(page.getByRole('heading', { name: 'Job Categories' })).toBeVisible();

  await page.getByRole('button', { name: /Add/ }).click();
  await expect(page.getByRole('heading', { name: 'Add Job Category' })).toBeVisible();
  const nameInput = page.getByRole('textbox').last();
  await nameInput.fill(categoryName);
  await expect(nameInput).toHaveValue(categoryName);
  const saveResponsePromise = page.waitForResponse(response =>
    response.url().endsWith('/api/v2/admin/job-categories') &&
    response.request().method() === 'POST'
  );
  await page.getByRole('button', { name: 'Save' }).click();
  const saveResponse = await saveResponsePromise;
  expect(saveResponse.ok()).toBeTruthy();
  await expect(page.getByText(categoryName, { exact: true })).toBeVisible();
});

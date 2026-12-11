import { test, expect } from '@playwright/test';
import nationalityData from '../../testdata/nationality.json';

test('creates a nationality and verifies it in the list', async ({ page }) => {
  test.setTimeout(60_000);

  const nationalityName = `${nationalityData.namePrefix} ${Date.now()}`;

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill(nationalityData.username);
  await page.getByRole('textbox', { name: 'Password' }).fill(nationalityData.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/\/dashboard\/index$/, { timeout: 30000 });
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'Admin' }).click();
  const topbar = page.getByRole('navigation', { name: 'Topbar Menu' });
  const nationalitiesLink = page.getByRole('link', { name: 'Nationalities' });
  if (!(await nationalitiesLink.isVisible())) {
    await topbar.getByText('Nationalities', { exact: true }).click();
  }
  await nationalitiesLink.click();
  await expect(page.getByRole('heading', { name: 'Nationalities' })).toBeVisible();

  await page.getByRole('button', { name: /Add/ }).click();
  await expect(page.getByRole('heading', { name: 'Add Nationality' })).toBeVisible();
  await page.getByRole('textbox').last().fill(nationalityName);
  await page.getByRole('button', { name: 'Save' }).click();

  //await expect(page.getByText('Successfully Saved')).toBeVisible();
  const savedNationality = page.getByRole('cell', { name: nationalityName, exact: true });
  const pagination = page.getByRole('navigation', { name: 'Pagination Navigation' });
  const rows = page.getByRole('row');
  let firstRowText = await rows.nth(1).innerText();

  const pageNumbers = (await pagination.getByRole('button').allTextContents())
    .map((text) => text.trim())
    .filter((text) => /^\d+$/.test(text) && text !== '1');

  for (const pageNumber of pageNumbers) {
    if (await savedNationality.isVisible()) {
      break;
    }

    await pagination.getByRole('button', { name: pageNumber, exact: true }).click();
    await expect(rows.nth(1)).not.toHaveText(firstRowText);
    firstRowText = await rows.nth(1).innerText();
  }

  await expect(savedNationality).toBeVisible();
});
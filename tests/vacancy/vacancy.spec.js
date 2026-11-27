import { test, expect } from '@playwright/test';

import vacancydata from "../../testdata/vacancy.json"

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username' }).fill('A');
  await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username' }).fill(vacancydata.Username);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(vacancydata.Password);
  await page.getByRole('button', { name: 'Login' }).click();


  await page.getByRole('link', { name: 'Recruitment' }).click();
  await page.getByRole('link', { name: 'Vacancies' }).click();
  
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('network admin');
  await page.locator('form i').click();
  await page.getByRole('textbox', { name: 'Type description here' }).click();
  await page.getByRole('textbox', { name: 'Type description here' }).fill('network admin role');
  await page.getByRole('textbox', { name: 'Type for hints...' }).click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).fill('m');
  await page.getByRole('textbox').nth(4).click();
  await page.getByRole('textbox').nth(4).fill('3');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByText('Browse').click();
  await page.getByRole('button', { name: 'Choose File' }).setInputFiles('WARSU-2592 POT.docx');
  await page.getByRole('button', { name: 'Save' }).nth(1).click();
  await expect(page.getByRole('row', { name: ' WARSU-2592 POT.docx 749.68' })).toBeVisible();
  await page.getByRole('row', { name: ' WARSU-2592 POT.docx 749.68' }).click();
  await page.getByRole('link', { name: 'Vacancies' }).click();
  await expect(page.getByText('network admin', { exact: true })).toBeVisible();
});
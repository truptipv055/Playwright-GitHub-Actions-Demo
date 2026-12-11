/*
import 'dotenv/config';
import { test, expect } from '@playwright/test';

test('Login and close user guide', async ({ page }) => {
  await page.goto(process.env.APP_URL!);

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME!);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD!);
  await page.getByRole('button', { name: 'Sign in' }).click();

  const userGuide = page.getByRole('button', { name: 'Close user guide' });
  await expect(userGuide).toBeVisible({ timeout: 15000 });
  await userGuide.click();

  await page.screenshot({ path: 'screenshots/user-guide-closed.png', fullPage: true });

  console.log('Login successful, user guide closed, screenshot captured!');
});
*/


import 'dotenv/config';
import { test, expect } from '@playwright/test';

test('Login and close user guide', async ({ page }) => {
  const appUrl = process.env.APP_URL;

  console.log('Application URL:', appUrl);

  if (!appUrl) throw new Error('APP_URL is missing!');

  await page.goto(appUrl);

  console.log('Actual page URL:', page.url());
  console.log('Page title:', await page.title());

  await page.screenshot({
    path: 'screenshots/initial-page.png',
    fullPage: true
  });

  await page.getByRole('textbox', { name: 'Username' })
    .fill(process.env.APP_USERNAME!);

  await page.getByRole('textbox', { name: 'Password' })
    .fill(process.env.APP_PASSWORD!);

  await page.getByRole('button', { name: 'Sign in' }).click();

  const userGuide = page.getByRole('button', { name: 'Close user guide' });
  await expect(userGuide).toBeVisible({ timeout: 15000 });
  await userGuide.click();

  await page.screenshot({
    path: 'screenshots/user-guide-closed.png',
    fullPage: true
  });

  console.log('Login successful! Screenshot captured!');
});


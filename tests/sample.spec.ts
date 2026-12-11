
import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

test('Login and close user guide', async ({ page }) => {
  await page.goto(process.env.APP_URL!);

  await page.getByRole('textbox', { name: 'Username' })
    .fill(process.env.APP_USERNAME!);

  await page.getByRole('textbox', { name: 'Password' })
    .fill(process.env.APP_PASSWORD!);

  //await page.getByRole('button', { name: 'Show Password' }).click();
  await page.getByRole('button', { name: 'Sign in' }).click();

  const userGuide = page.getByRole('button', { name: 'Close user guide' });
  await expect(userGuide).toBeVisible();

  //console.log('Successfully logged in!');

  await userGuide.click();
});

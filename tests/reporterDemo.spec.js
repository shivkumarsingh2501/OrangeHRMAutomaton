import { test, expect } from '@playwright/test';

test('OrangeHRM Login Pass Test', async ({ page }) => {

    await page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    await page.fill(
      '[name="username"]',
      'Admin'
    );

    await page.fill(
      '[name="password"]',
      'admin123'
    );

    await page.click(
      'button[type="submit"]'
    );

    await expect(page).toHaveURL(/dashboard/);

});

test('OrangeHRM Failing Test', async ({ page }) => {

    await page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    await expect(page.locator('h1'))
      .toHaveText('Wrong Text');

});
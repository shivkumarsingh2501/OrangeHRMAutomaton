import { test, expect } from '@playwright/test';

test('OrangeHRM UI Practice',
async ({ page }) => {

    console.log('Opening Login Page');

    await page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    console.log('Entering Username');

    await page.fill(
      '[name="username"]',
      'Admin'
    );

    console.log('Entering Password');

    await page.fill(
      '[name="password"]',
      'admin123'
    );

    console.log('Clicking Login');

    await page.click(
      'button[type="submit"]'
    );

    console.log('Verifying Dashboard');

    await expect(page).toHaveURL(/dashboard/);

});
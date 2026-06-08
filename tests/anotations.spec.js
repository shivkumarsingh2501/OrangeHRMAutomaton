import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Login Module', () => {

  test.beforeEach(async ({ page }) => {

    await page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

  });

  test('Valid Login @smoke', {
    annotation: {
      type: 'module',
      description: 'login'
    }
  }, async ({ page }) => {

    await page.fill('[name="username"]', 'Admin');

    await page.fill('[name="password"]', 'admin123');

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/dashboard/);

  });

  test.skip('Forgot Password Test', async ({ page }) => {

  });

  test.fail('Broken Employee Delete Flow', async ({ page }) => {

  });

});
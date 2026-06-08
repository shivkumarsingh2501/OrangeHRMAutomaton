import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { config } from '../utils/config.js';

test.describe('OrangeHRM login automation', () => {
  test('logs in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate(config.baseUrl);
    await loginPage.login(config.username, config.password);
    await loginPage.clickLogin();

    await expect(loginPage.dashboardText).toBeVisible();
    await expect(page).toHaveURL(/dashboard/i);
  });

  test('shows an error for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate(config.baseUrl);
    await loginPage.login(config.username, 'wrongPassword');
    await loginPage.clickLogin();

    await expect(loginPage.validationMessage).toContainText(/Invalid credentials/i);
  });
});

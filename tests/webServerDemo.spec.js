import { test, expect }
from '@playwright/test';

test('OrangeHRM WebServer Demo',
async ({ page }) => {

    await page.goto('/');

    await expect(
      page.locator('h1')
    ).toHaveText(
      'OrangeHRM Login'
    );

});
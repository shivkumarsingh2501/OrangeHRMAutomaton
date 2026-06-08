
import { test, expect } from '@playwright/test';



test('Expect Timeout Demo',
async ({ page }) => {

    await page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    await expect(
      page.locator('.wrong-class')
    ).toBeVisible();

});
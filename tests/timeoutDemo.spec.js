import { test, expect } from '@playwright/test';

test('Test Timeout Demo',
async ({ page }) => {

    await page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    console.log(
      'Waiting 35 seconds...'
    );

    await page.waitForTimeout(35000);

});
import { test as setup } from '@playwright/test';

setup('OrangeHRM Login Setup', async ({ page }) => {

  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  );

  await page.fill('[name="username"]', 'Admin');

  await page.fill('[name="password"]', 'admin123');

  await page.click('button[type="submit"]');

  await page.context().storageState({
    path: 'state.json'
  });

});
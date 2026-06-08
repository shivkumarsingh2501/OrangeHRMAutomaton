import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('OrangeHRM Login Accessibility', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  const results = await new AxeBuilder({ page }).analyze();
  console.log(results.violations);
  expect(results.violations).toEqual([]);
});
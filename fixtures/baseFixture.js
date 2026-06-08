import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export const test = base.extend({

  loginPage: async ({ page }, use) => {

    const loginPage = new LoginPage(page);

    await page.goto(
      'https://opensource-demo.orangehrmlive.com'
    );

    await use(loginPage);

  }

});
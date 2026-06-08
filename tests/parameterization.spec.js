
import { test } from '../fixtures/baseFixture';

[
  {
    username: 'Admin',
    password: 'admin123'
  },

  {
    username: 'HRUser',
    password: 'hr123'
  },

  {
    username: 'ESSUser',
    password: 'ess123'
  }

].forEach(({ username, password }) => {

  test(`Login Test for ${username}`,
  async ({ page }) => {

      await page.goto(
       'https://opensource-demo.orangehrmlive.com'
      );

      await page.fill(
       '[name="username"]',
       username
      );

      await page.fill(
       '[name="password"]',
       password
      );

      await page.click(
       'button[type="submit"]'
      );

  });

});


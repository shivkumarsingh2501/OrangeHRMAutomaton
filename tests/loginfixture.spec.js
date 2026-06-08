import { test } from '../fixtures/baseFixture';

test('Valid Login', async ({ loginPage }) => {

  await loginPage.login(
    'Admin',
    'admin123'
  );

});


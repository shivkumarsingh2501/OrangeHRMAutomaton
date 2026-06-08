import { test, expect } from '@playwright/test';

test.beforeAll(async () => {

    console.log(
      'BeforeAll Running'
    );

});

test.afterAll(async () => {

    console.log(
      'AfterAll Running'
    );

});

test('Retry Worker Demo',
async ({ page }) => {

    const random =
      Math.floor(Math.random() * 2);

    console.log(
      'Random:',
      random
    );

    expect(random).toBe(1);

});
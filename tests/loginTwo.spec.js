import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import testData from '../fixtures/ValidTestData.json' with { type: 'json' };


test.describe("OrangeHRM login tests", () => {
    testData.forEach((data, index) => {
        test(`login Test ${index + 1} - ${data.expected}`, async ({ page }) => {
            const loginPage = new LoginPage(page);
            await loginPage.navigate();
            await loginPage.login(data.username, data.password);
            await loginPage.clickLogin();
            if (data.expected === 'success') {
                await loginPage.isDashboardVisible();
            } else {
                const error = await loginPage.getErrorMessage();
                expect(error.toLowerCase()).toContain(data.expected.toLowerCase());
            }
        });
    });
});


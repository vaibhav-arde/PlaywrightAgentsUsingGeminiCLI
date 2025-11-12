// spec: apps/web-client-e2e/src/plan/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login Functionality', () => {
  test('Unsuccessful Login with Invalid Password', async ({ page }) => {
    // 1. Navigate to the login page.
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter the username `standard_user` in the "Username" input field.
    await page.locator('[data-test="username"]').fill('standard_user');

    // 3. Enter an invalid password (e.g., `invalid_password`) in the "Password" input field.
    await page.locator('[data-test="password"]').fill('invalid_password');

    // 4. Click the "Login" button.
    await page.locator('[data-test="login-button"]').click();

    // Expected Results:
    // - An error message is displayed: "Epic sadface: Username and password do not match any user in this service".
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
    // - The user remains on the login page.
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    // - The input fields for username and password are not cleared.
    await expect(page.locator('[data-test="username"]')).toHaveValue('standard_user');
    await expect(page.locator('[data-test="password"]')).toHaveValue('invalid_password');
  });
});

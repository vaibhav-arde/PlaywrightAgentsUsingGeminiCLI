// spec: apps/web-client-e2e/src/plan/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login Functionality', () => {
  test('Unsuccessful Login with Locked Out User', async ({ page }) => {
    // 1. Navigate to the login page.
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter the username `locked_out_user` in the "Username" input field.
    await page.locator('[data-test="username"]').fill('locked_out_user');

    // 3. Enter the password `secret_sauce` in the "Password" input field.
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 4. Click the "Login" button.
    await page.locator('[data-test="login-button"]').click();

    // Expected Results:
    // - An error message is displayed: "Epic sadface: Sorry, this user has been locked out.".
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    // - The user remains on the login page.
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    // - The input fields for username and password are not cleared.
    await expect(page.locator('[data-test="username"]')).toHaveValue('locked_out_user');
    await expect(page.locator('[data-test="password"]')).toHaveValue('secret_sauce');
  });
});

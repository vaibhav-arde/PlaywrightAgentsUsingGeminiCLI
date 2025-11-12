// spec: apps/web-client-e2e/src/plan/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login Functionality', () => {
  test('Successful Login with Standard User', async ({ page }) => {
    // 1. Navigate to the login page at https://www.saucedemo.com/.
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter the username `standard_user` in the "Username" input field.
    await page.locator('[data-test="username"]').fill('standard_user');

    // 3. Enter the password `secret_sauce` in the "Password" input field.
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 4. Click the "Login" button.
    await page.locator('[data-test="login-button"]').click();

    // Expected Results:
    // - The user is redirected to the products page (`/inventory.html`).
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    // - The URL of the page is `https://www.saucedemo.com/inventory.html`.
    await expect(page.url()).toBe('https://www.saucedemo.com/inventory.html');
    // - The shopping cart icon is visible in the top-right corner.
    await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
    // - The title of the page is "Products".
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });
});

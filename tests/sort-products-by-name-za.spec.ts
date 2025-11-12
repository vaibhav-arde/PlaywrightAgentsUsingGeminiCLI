// spec: apps/web-client-e2e/src/plan/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Listing and Sorting', () => {
  test('Sort Products by Name (Z to A)', async ({ page }) => {
    // 1. Log in with the `standard_user`.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 2. Click on the sort dropdown and select "Name (Z to A)".
    await page.locator('[data-test="product-sort-container"]').selectOption(['za']);

    // Expected Results:
    // - The products are sorted in descending order by name.
    // - The first product is "Test.allTheThings() T-Shirt (Red)".
    await expect(page.locator('.inventory_item_name').first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
    // - The last product is "Sauce Labs Backpack".
    await expect(page.locator('.inventory_item_name').last()).toHaveText('Sauce Labs Backpack');
  });
});

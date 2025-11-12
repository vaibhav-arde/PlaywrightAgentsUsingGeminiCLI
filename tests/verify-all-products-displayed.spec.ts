// spec: apps/web-client-e2e/src/plan/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Listing and Sorting', () => {
  test('Verify All Products are Displayed', async ({ page }) => {
    // 1. Log in with the `standard_user`.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 2. Verify that the page displays a list of products.
    // Expected Results:
    // - The page should display 6 products.
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    // - Each product should have a name, image, description, price, and an "Add to cart" button.
    await expect(page.locator('.inventory_item').first().locator('.inventory_item_name')).toBeVisible();
    await expect(page.locator('.inventory_item').first().locator('.inventory_item_img')).toBeVisible();
    await expect(page.locator('.inventory_item').first().locator('.inventory_item_desc')).toBeVisible();
    await expect(page.locator('.inventory_item').first().locator('.inventory_item_price')).toBeVisible();
    await expect(page.locator('.inventory_item').first().locator('[data-test^="add-to-cart"]')).toBeVisible();
  });
});

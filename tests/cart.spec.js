// tests/cart.spec.js
// Test Case: Add to Cart on OpenCart Demo Site
// Author: Student Project
// Date: 2024

const { test, expect } = require('@playwright/test');

// MacBook product page (stable product on demo site)
const MACBOOK_URL = 'https://demo.opencart.com/index.php?route=product/product&product_id=43';
const IPHONE_URL  = 'https://demo.opencart.com/index.php?route=product/product&product_id=40';

test.describe('Add to Cart Tests', () => {

  // TC06 - Add a single product to cart
  test('TC06 - Add MacBook to cart', async ({ page }) => {
    // Go to MacBook product page
    await page.goto(MACBOOK_URL);
    await page.waitForLoadState('domcontentloaded');

    // Click Add to Cart button
    await page.click('#button-cart');

    // Check success message appears
    const alert = page.locator('.alert-success');
    await expect(alert).toBeVisible({ timeout: 10000 });
    await expect(alert).toContainText('shopping cart');

    console.log('TC06 PASSED - MacBook added to cart');
  });

  // TC07 - Cart count increases after adding product
  test('TC07 - Cart count increases', async ({ page }) => {
    await page.goto(MACBOOK_URL);
    await page.waitForLoadState('domcontentloaded');

    // Get cart count before adding
    const cartBtnBefore = await page.locator('#cart button').textContent();
    const beforeCount = parseInt(cartBtnBefore.match(/\d+/)?.[0] || '0');

    // Add to cart
    await page.click('#button-cart');
    await page.waitForSelector('.alert-success', { timeout: 10000 });

    // Get cart count after adding
    const cartBtnAfter = await page.locator('#cart button').textContent();
    const afterCount = parseInt(cartBtnAfter.match(/\d+/)?.[0] || '0');

    expect(afterCount).toBeGreaterThan(beforeCount);
    console.log(`TC07 PASSED - Cart count: ${beforeCount} → ${afterCount}`);
  });

  // TC08 - Add product with quantity 2
  test('TC08 - Add product with quantity 2', async ({ page }) => {
    await page.goto(IPHONE_URL);
    await page.waitForLoadState('domcontentloaded');

    // Change quantity to 2
    await page.fill('#input-quantity', '2');

    // Add to cart
    await page.click('#button-cart');

    // Check success message
    const alert = page.locator('.alert-success');
    await expect(alert).toBeVisible({ timeout: 10000 });

    console.log('TC08 PASSED - Product added with quantity 2');
  });

  // TC09 - View cart page after adding product
  test('TC09 - Cart page shows added product', async ({ page }) => {
    // Add product first
    await page.goto(MACBOOK_URL);
    await page.waitForLoadState('domcontentloaded');
    await page.click('#button-cart');
    await page.waitForSelector('.alert-success', { timeout: 10000 });

    // Go to cart page
    await page.goto('https://demo.opencart.com/index.php?route=checkout/cart');
    await page.waitForLoadState('domcontentloaded');

    // Cart should not be empty
    const emptyMsg = page.locator('#content p');
    const isEmpty = await emptyMsg.filter({ hasText: 'empty' }).count();
    expect(isEmpty).toBe(0);

    // Product row should be visible
    const cartRow = page.locator('.table-bordered tbody tr').first();
    await expect(cartRow).toBeVisible();

    console.log('TC09 PASSED - Cart page shows added product');
  });

  // TC10 - Remove product from cart
  test('TC10 - Remove product from cart', async ({ page }) => {
    // Add product first
    await page.goto(MACBOOK_URL);
    await page.waitForLoadState('domcontentloaded');
    await page.click('#button-cart');
    await page.waitForSelector('.alert-success', { timeout: 10000 });

    // Go to cart
    await page.goto('https://demo.opencart.com/index.php?route=checkout/cart');
    await page.waitForLoadState('domcontentloaded');

    // Click the Remove button
    const removeBtn = page.locator('button[data-original-title="Remove"]').first();
    await removeBtn.click();
    await page.waitForLoadState('domcontentloaded');

    // Cart should now be empty
    const content = await page.locator('#content').textContent();
    expect(content).toContain('empty');

    console.log('TC10 PASSED - Product removed from cart');
  });

});

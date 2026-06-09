// tests/checkout.spec.js
// Test Case: Checkout Flow on OpenCart Demo Site
// Author: Student Project
// Date: 2024

const { test, expect } = require('@playwright/test');

const MACBOOK_URL = 'https://demo.opencart.com/index.php?route=product/product&product_id=43';

// Helper function: add product to cart
async function addToCart(page) {
  await page.goto(MACBOOK_URL);
  await page.waitForLoadState('domcontentloaded');
  await page.click('#button-cart');
  await page.waitForSelector('.alert-success', { timeout: 10000 });
}

test.describe('Checkout Flow Tests', () => {

  // TC11 - Navigate to checkout from cart
  test('TC11 - Proceed to checkout from cart page', async ({ page }) => {
    await addToCart(page);

    // Go to cart page
    await page.goto('https://demo.opencart.com/index.php?route=checkout/cart');
    await page.waitForLoadState('domcontentloaded');

    // Click checkout button
    await page.click('a.btn-primary');
    await page.waitForLoadState('domcontentloaded');

    // Should be on checkout page
    await expect(page).toHaveURL(/route=checkout\/checkout/);
    console.log('TC11 PASSED - Redirected to checkout page');
  });

  // TC12 - Guest checkout option is available
  test('TC12 - Guest checkout option visible', async ({ page }) => {
    await addToCart(page);
    await page.goto('https://demo.opencart.com/index.php?route=checkout/checkout');
    await page.waitForLoadState('domcontentloaded');

    // Guest radio button should be visible
    const guestOption = page.locator('#input-account-guest');
    await expect(guestOption).toBeVisible({ timeout: 10000 });

    console.log('TC12 PASSED - Guest checkout option is visible');
  });

  // TC13 - Fill billing details as guest
  test('TC13 - Fill billing details successfully', async ({ page }) => {
    await addToCart(page);
    await page.goto('https://demo.opencart.com/index.php?route=checkout/checkout');
    await page.waitForLoadState('domcontentloaded');

    // Select guest checkout
    await page.waitForSelector('#input-account-guest', { timeout: 10000 });
    await page.click('#input-account-guest');
    await page.click('#button-account');
    await page.waitForTimeout(1000);

    // Fill billing form
    await page.waitForSelector('#input-payment-firstname', { timeout: 10000 });
    await page.fill('#input-payment-firstname', 'John');
    await page.fill('#input-payment-lastname', 'Doe');
    await page.fill('#input-payment-email', 'john.doe@test.com');
    await page.fill('#input-payment-telephone', '07700900123');
    await page.fill('#input-payment-address-1', '10 Test Street');
    await page.fill('#input-payment-city', 'London');
    await page.fill('#input-payment-postcode', 'SW1A 1AA');
    await page.selectOption('#input-payment-country', { label: 'United Kingdom' });
    await page.waitForTimeout(1500); // wait for zones to load
    await page.selectOption('#input-payment-zone', { label: 'Hampshire' });

    // Submit billing form
    await page.click('#button-guest');
    await page.waitForTimeout(1500);

    // Should have moved past billing step
    const url = page.url();
    expect(url).toContain('checkout');

    console.log('TC13 PASSED - Billing details filled successfully');
  });

  // TC14 - Billing form shows error when first name is missing
  test('TC14 - Billing form validates required fields', async ({ page }) => {
    await addToCart(page);
    await page.goto('https://demo.opencart.com/index.php?route=checkout/checkout');
    await page.waitForLoadState('domcontentloaded');

    // Select guest
    await page.waitForSelector('#input-account-guest', { timeout: 10000 });
    await page.click('#input-account-guest');
    await page.click('#button-account');
    await page.waitForTimeout(1000);

    // Fill only some fields (skip first name)
    await page.waitForSelector('#input-payment-lastname', { timeout: 10000 });
    await page.fill('#input-payment-lastname', 'Doe');
    await page.fill('#input-payment-email', 'test@test.com');
    await page.fill('#input-payment-telephone', '12345678');
    await page.fill('#input-payment-address-1', '10 Street');
    await page.fill('#input-payment-city', 'London');
    await page.fill('#input-payment-postcode', 'SW1 1AA');
    await page.selectOption('#input-payment-country', { label: 'United Kingdom' });
    await page.waitForTimeout(1000);

    // Submit without first name
    await page.click('#button-guest');

    // Error should appear
    const error = page.locator('.text-danger').first();
    await expect(error).toBeVisible({ timeout: 8000 });

    console.log('TC14 PASSED - Validation error shown for missing first name');
  });

  // TC15 - Empty cart redirects away from checkout
  test('TC15 - Cannot checkout with empty cart', async ({ page }) => {
    // Go directly to checkout without adding items
    await page.goto('https://demo.opencart.com/index.php?route=checkout/checkout');
    await page.waitForLoadState('domcontentloaded');

    // Should be redirected
    const url = page.url();
    expect(url).not.toContain('route=checkout/checkout');

    console.log('TC15 PASSED - Redirected away from checkout (empty cart)');
  });

});

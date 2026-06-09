// tests/payment.spec.js
// Test Case: Payment Flow on OpenCart Demo Site
// Author: Student Project
// Date: 2024

const { test, expect } = require('@playwright/test');

const MACBOOK_URL = 'https://demo.opencart.com/index.php?route=product/product&product_id=43';

// Helper: go through all steps to reach payment step
async function reachPaymentStep(page) {
  // Step 1: Add product to cart
  await page.goto(MACBOOK_URL);
  await page.waitForLoadState('domcontentloaded');
  await page.click('#button-cart');
  await page.waitForSelector('.alert-success', { timeout: 10000 });

  // Step 2: Go to checkout
  await page.goto('https://demo.opencart.com/index.php?route=checkout/checkout');
  await page.waitForLoadState('domcontentloaded');

  // Step 3: Select guest checkout
  await page.waitForSelector('#input-account-guest', { timeout: 10000 });
  await page.click('#input-account-guest');
  await page.click('#button-account');
  await page.waitForTimeout(1000);

  // Step 4: Fill billing details
  await page.waitForSelector('#input-payment-firstname', { timeout: 10000 });
  await page.fill('#input-payment-firstname', 'Test');
  await page.fill('#input-payment-lastname', 'User');
  await page.fill('#input-payment-email', `testuser${Date.now()}@mail.com`);
  await page.fill('#input-payment-telephone', '07700900000');
  await page.fill('#input-payment-address-1', '123 Demo Street');
  await page.fill('#input-payment-city', 'London');
  await page.fill('#input-payment-postcode', 'SW1A 1AA');
  await page.selectOption('#input-payment-country', { label: 'United Kingdom' });
  await page.waitForTimeout(1500);
  await page.selectOption('#input-payment-zone', { label: 'Hampshire' });
  await page.click('#button-guest');
  await page.waitForTimeout(1500);

  // Step 5: Delivery details (use billing address)
  const deliveryContinue = page.locator('#button-guest-shipping');
  if (await deliveryContinue.isVisible()) {
    await deliveryContinue.click();
    await page.waitForTimeout(1000);
  }

  // Step 6: Select shipping method
  await page.waitForSelector('input[name="shipping_method"]', { timeout: 10000 });
  await page.locator('input[name="shipping_method"]').first().check();
  await page.click('#button-shipping-method');
  await page.waitForTimeout(1000);
}

test.describe('Payment Flow Tests', () => {

  // TC16 - Payment method step is displayed
  test('TC16 - Payment method options are shown', async ({ page }) => {
    await reachPaymentStep(page);

    // Payment method radio buttons should be visible
    const paymentMethod = page.locator('input[name="payment_method"]').first();
    await expect(paymentMethod).toBeVisible({ timeout: 10000 });

    console.log('TC16 PASSED - Payment method options are visible');
  });

  // TC17 - Can select a payment method
  test('TC17 - Select payment method', async ({ page }) => {
    await reachPaymentStep(page);

    // Select the first available payment method
    await page.waitForSelector('input[name="payment_method"]', { timeout: 10000 });
    await page.locator('input[name="payment_method"]').first().check();

    const isChecked = await page.locator('input[name="payment_method"]').first().isChecked();
    expect(isChecked).toBeTruthy();

    console.log('TC17 PASSED - Payment method selected successfully');
  });

  // TC18 - Confirm order button appears after payment selection
  test('TC18 - Confirm order button is visible', async ({ page }) => {
    await reachPaymentStep(page);

    await page.waitForSelector('input[name="payment_method"]', { timeout: 10000 });
    await page.locator('input[name="payment_method"]').first().check();

    // Accept terms if shown
    const termsCheckbox = page.locator('input[name="agree"]');
    if (await termsCheckbox.isVisible()) {
      await termsCheckbox.check();
    }

    await page.click('#button-payment-method');
    await page.waitForTimeout(1500);

    // Confirm button should now be visible
    const confirmBtn = page.locator('#button-confirm');
    await expect(confirmBtn).toBeVisible({ timeout: 10000 });

    console.log('TC18 PASSED - Confirm order button is visible');
  });

  // TC19 - Place order and reach success page
  test('TC19 - Place order successfully', async ({ page }) => {
    await reachPaymentStep(page);

    await page.waitForSelector('input[name="payment_method"]', { timeout: 10000 });
    await page.locator('input[name="payment_method"]').first().check();

    // Accept terms if shown
    const termsCheckbox = page.locator('input[name="agree"]');
    if (await termsCheckbox.isVisible()) {
      await termsCheckbox.check();
    }

    await page.click('#button-payment-method');
    await page.waitForTimeout(1500);

    // Click confirm order
    const confirmBtn = page.locator('#button-confirm');
    await confirmBtn.waitFor({ state: 'visible', timeout: 10000 });
    await confirmBtn.click();
    await page.waitForLoadState('domcontentloaded');

    // Should land on success page
    const heading = await page.locator('#content h1').textContent().catch(() => '');
    const url = page.url();

    const isSuccess =
      url.includes('checkout/success') ||
      heading.toLowerCase().includes('order') ||
      heading.toLowerCase().includes('success');

    expect(isSuccess).toBeTruthy();
    console.log(`TC19 PASSED - Order placed. Page: "${heading}"`);
  });

  // TC20 - Success page has a Continue button
  test('TC20 - Success page shows Continue button', async ({ page }) => {
    await reachPaymentStep(page);

    await page.waitForSelector('input[name="payment_method"]', { timeout: 10000 });
    await page.locator('input[name="payment_method"]').first().check();

    const termsCheckbox = page.locator('input[name="agree"]');
    if (await termsCheckbox.isVisible()) {
      await termsCheckbox.check();
    }

    await page.click('#button-payment-method');
    await page.waitForTimeout(1500);

    const confirmBtn = page.locator('#button-confirm');
    if (await confirmBtn.isVisible({ timeout: 10000 })) {
      await confirmBtn.click();
      await page.waitForLoadState('domcontentloaded');

      // Continue button should be on success page
      const continueBtn = page.locator('#content .btn-primary').first();
      await expect(continueBtn).toBeVisible({ timeout: 10000 });
      console.log('TC20 PASSED - Continue button visible on success page');
    }
  });

});

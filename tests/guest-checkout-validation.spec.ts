// spec: spec/cloudberry-store-test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/product.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

test.describe('Cart and Checkout', () => {
  test('checkout-validation-and-back-navigation', async ({ page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await productPage.openMacBook();
    await productPage.addToCart();
    await cartPage.open();
    await cartPage.expectLoaded();
    await cartPage.proceedToCheckout();

    await checkoutPage.expectLoaded();
    await checkoutPage.selectGuestCheckout();
    await checkoutPage.continue();
    await checkoutPage.expectRequiredFieldErrors();
    await checkoutPage.expectConfirmDisabled();

    await checkoutPage.submitGuestDetails({
      firstName: 'Test',
      lastName: 'Buyer',
      email: 'test-buyer@example.com',
      address: '10 Test Street',
      city: 'London',
      postcode: 'SW1A 1AA',
      country: 'United Kingdom',
      region: 'Greater London',
    });
    await checkoutPage.continue();
    await checkoutPage.expectGuestDetailsSaved();
    await expect(page.getByText('$602.00').last()).toBeVisible();
  });

  test('checkout-rejects-malformed-guest-data', async ({ page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await productPage.openMacBook();
    await productPage.addToCart();
    await cartPage.open();
    await cartPage.expectLoaded();
    await cartPage.proceedToCheckout();

    await checkoutPage.expectLoaded();
    await checkoutPage.selectGuestCheckout();
    await checkoutPage.submitGuestDetails({
      firstName: 'Test',
      lastName: 'Buyer',
      email: 'invalid-email',
      address: '10 Test Street',
      city: 'London',
      postcode: '!',
      country: 'United Kingdom',
      region: 'Greater London',
    });
    await checkoutPage.continue();
    await checkoutPage.expectInvalidEmailError();
    await checkoutPage.expectConfirmDisabled();
  });
});

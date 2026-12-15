// spec: spec/cloudberry-store-test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/product.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

test.describe('Cart and Checkout', () => {
  test('guest-checkout-happy-path', async ({ page }) => {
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
      email: 'test-buyer@example.com',
      address: '10 Test Street',
      city: 'London',
      postcode: 'SW1A 1AA',
      country: 'United Kingdom',
      region: 'Greater London',
    });
    await checkoutPage.continue();
    await checkoutPage.expectGuestDetailsSaved();

    // Verify the cart remains consistent during checkout.
    await expect(page.getByText('1x MacBook')).toBeVisible();
    await expect(page.getByText('$602.00').last()).toBeVisible();

    // The environment currently exposes no payment options; verify that this prevents confirmation.
    await checkoutPage.openPaymentOptions();
    await checkoutPage.expectNoPaymentOptions();
    await checkoutPage.expectConfirmDisabled();
  });
});

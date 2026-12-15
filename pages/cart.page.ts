import { expect, type Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb');
  }

  async expectLoaded() {
    await expect(this.page.getByRole('heading', { name: 'Shopping Cart' })).toBeVisible();
  }

  async proceedToCheckout() {
    await this.page.getByRole('link', { name: 'Checkout', exact: true }).click();
  }
}

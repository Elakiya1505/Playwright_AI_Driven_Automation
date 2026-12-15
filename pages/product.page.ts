import type { Page } from '@playwright/test';

export class ProductPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async openMacBook() {
    await this.page.goto('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=43');
  }

  async addToCart() {
    await this.page.getByRole('button', { name: 'Add to Cart' }).click();
  }
}

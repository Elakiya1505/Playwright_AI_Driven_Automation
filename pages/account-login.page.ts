import { expect, type Page } from '@playwright/test';

export class AccountLoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('https://www.cloudberrystore.services/index.php?route=account/login&language=en-gb');
  }

  async expectLoaded() {
    await expect(this.page.getByRole('heading', { name: 'Returning Customer' })).toBeVisible();
    await expect(this.page.getByRole('textbox', { name: 'E-Mail Address' })).toBeVisible();
    await expect(this.page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  }

  async login(email: string, password: string) {
    await this.page.getByRole('textbox', { name: 'E-Mail Address' }).fill(email);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
    await this.page.getByRole('button', { name: 'Login', exact: true }).click();
  }

  async expectLoginRejected() {
    await expect(this.page.getByText(/Warning: No match for E-Mail Address and\/or Password/i)).toBeVisible();
    await expect(this.page).toHaveURL(/route=account\/login/);
  }
}

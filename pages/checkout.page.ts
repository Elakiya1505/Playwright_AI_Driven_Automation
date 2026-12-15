import { expect, type Page } from '@playwright/test';

export interface GuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
  region: string;
}

export class CheckoutPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async expectLoaded() {
    await expect(this.page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
  }

  async selectGuestCheckout() {
    const guestCheckout = this.page.getByRole('radio', { name: 'Guest Checkout' });
    await guestCheckout.click();
    await expect(guestCheckout).toBeChecked();
  }

  async submitGuestDetails(details: GuestDetails) {
    await this.page.getByRole('textbox', { name: '* First Name' }).fill(details.firstName);
    await this.page.getByRole('textbox', { name: '* Last Name' }).fill(details.lastName);
    await this.page.getByRole('textbox', { name: '* E-Mail' }).fill(details.email);
    await this.page.getByRole('textbox', { name: '* Address' }).fill(details.address);
    await this.page.getByRole('textbox', { name: '* City' }).fill(details.city);
    await this.page.getByRole('textbox', { name: '* Post Code' }).fill(details.postcode);
    await this.page.getByLabel('Country').selectOption(details.country);
    await this.page.getByLabel('Region / State').selectOption(details.region);
  }

  async continue() {
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async expectRequiredFieldErrors() {
    await expect(this.page.getByText(/First Name must be between/i)).toBeVisible();
    await expect(this.page.getByText(/Last Name must be between/i)).toBeVisible();
    await expect(this.page.getByText(/E-Mail address does not appear to be valid/i)).toBeVisible();
  }

  async expectInvalidEmailError() {
    await expect(this.page.getByText(/E-Mail address does not appear to be valid/i)).toBeVisible();
  }

  async expectGuestDetailsSaved() {
    await expect(this.page.getByText('Success: Your guest account information has been saved!')).toBeVisible();
  }

  async expectConfirmDisabled() {
    await expect(this.page.getByRole('button', { name: 'Confirm Order' })).toBeDisabled();
  }

  async openPaymentOptions() {
    await this.page.getByRole('button', { name: 'Choose' }).click();
  }

  async expectNoPaymentOptions() {
    await expect(this.page.getByText(/No Payment options are available/i)).toBeVisible();
  }
}

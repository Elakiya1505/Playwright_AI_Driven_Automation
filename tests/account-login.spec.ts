// spec: spec/cloudberry-store-test.plan.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { AccountLoginPage } from '../pages/account-login.page';

test.describe('Account Login', () => {
  test('login-rejects-invalid-credentials', async ({ page }) => {
    const loginPage = new AccountLoginPage(page);
    await loginPage.open();
    await loginPage.expectLoaded();
    await loginPage.login('invalid-user@example.com', 'invalid-password');
    await loginPage.expectLoginRejected();
  });
});

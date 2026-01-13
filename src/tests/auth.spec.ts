// auth.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Domain-agnostic login test

test.describe('Authentication', () => {
  test('should login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto('/login');
    await loginPage.login('validUser', 'validPass');
    // Add a generic assertion for post-login state
    await expect(page).not.toHaveURL(/login/);
  });

  test('should show error with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto('/login');
    await loginPage.login('invalidUser', 'invalidPass');
    await expect(await loginPage.getErrorMessage()).not.toBeNull();
  });
});

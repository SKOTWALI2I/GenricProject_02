// form.spec.ts
import { test, expect } from '@playwright/test';

// Domain-agnostic form validation test

test.describe('Form Validation', () => {
  test('should show validation errors for empty required fields', async ({ page }) => {
    await page.goto('/form');
    await page.click('button[type="submit"]');
    // Check for generic error/validation messages
    await expect(page.locator('.error, [role="alert"], .validation-message')).toBeVisible();
  });

  test('should submit form with valid data', async ({ page }) => {
    await page.goto('/form');
    // Fill in generic fields
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[type="email"]', 'test@example.com');
    await page.click('button[type="submit"]');
    // Check for success message or navigation
    await expect(page.locator('.success, [role="status"], .alert-success')).toBeVisible();
  });
});

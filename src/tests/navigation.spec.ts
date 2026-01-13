// navigation.spec.ts
import { test, expect } from '@playwright/test';
import { CommonPage } from '../pages/CommonPage';

test.describe('Navigation', () => {
  test('should navigate to About page', async ({ page }) => {
    const commonPage = new CommonPage(page);
    await commonPage.goto('/');
    await commonPage.navigateTo('About');
    await expect(page).toHaveURL(/about/i);
  });
});

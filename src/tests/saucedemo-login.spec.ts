// saucedemo-login.spec.ts
import { test, expect } from '@playwright/test';
import { SauceDemoLoginPage } from '../pages/SauceDemoLoginPage';
import { SauceDemoProductsPage } from '../pages/SauceDemoProductsPage';

const BASE_URL = 'https://www.saucedemo.com';

test('Saucedemo login and product verification', async ({ page }) => {
  // Step 1: Navigate to the site
  await page.goto(BASE_URL);

  // Step 2: Verify login page is displayed
  const loginPage = new SauceDemoLoginPage(page);
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();

  // Step 3-5: Login
  await loginPage.login('standard_user', 'secret_sauce');

  // Step 6: Wait for products page to load
  const productsPage = new SauceDemoProductsPage(page);
  await expect(productsPage.productList).toBeVisible();

  // Step 7: Verify product list is displayed
  const count = await productsPage.getProductCount();
  expect(count).toBeGreaterThan(0);

  // Step 8: Verify "Sauce Labs Backpack" is present
  await expect(productsPage.productNames.filter({ hasText: 'Sauce Labs Backpack' }).first()).toBeVisible();
});

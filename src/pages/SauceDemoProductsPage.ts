// SauceDemoProductsPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SauceDemoProductsPage extends BasePage {
  readonly productList: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    super(page);
    this.productList = page.locator('.inventory_list');
    this.productNames = page.locator('.inventory_item_name');
  }

  async isLoaded() {
    return this.productList.isVisible();
  }

  async hasProduct(productName: string) {
    return this.productNames.filter({ hasText: productName }).first().isVisible();
  }

  async getProductCount() {
    return this.productNames.count();
  }
}

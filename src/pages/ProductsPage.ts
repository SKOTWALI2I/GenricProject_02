import { Page, Locator } from '@playwright/test';
import { BasePage } from '../config/BasePage';
import { ProductsLocators } from '../locators/products.locators';
import * as actions from '../utils/actions';

export class ProductsPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  // ------------------ Getters for locators ------------------
  get productList(): Locator {
    return this.getBySelector(ProductsLocators.productList);
  }

  get productNames(): Locator {
    return this.getBySelector(ProductsLocators.productNames);
  }

  // ------------------ Common Utility ------------------
  private getProductLocator(productName: string): Locator {
    return actions.getLocatorByText(this.productNames, productName);
  }

  // ------------------ Actions / Verifications ------------------

  async isLoaded(): Promise<boolean> {
    try {
      await actions.waitForVisible(this.productList);
      return true;
    } catch {
      return false;
    }
  }

  async hasProduct(productName: string): Promise<boolean> {
    const product = this.getProductLocator(productName);
    return actions.isVisible(product);
  }

  async getProductCount(): Promise<number> {
    return actions.getCount(this.productNames);
  }

  // ------------------ Optional Combined Methods ------------------
  async verifyProductExists(productName: string): Promise<void> {
    const product = this.getProductLocator(productName);
    if (!(await actions.isVisible(product))) {
      // Optional: Take screenshot on failure for debugging
      await this.page.screenshot({ path: `errors/product_not_found_${Date.now()}.png` });
      throw new Error(`Product "${productName}" not found on products page`);
    }
  }

  // ------------------ Bonus: Verify multiple products ------------------
  async verifyMultipleProductsExist(productNames: string[]): Promise<void> {
    for (const name of productNames) {
      await this.verifyProductExists(name);
    }
  }
}

// flows/SauceDemoProductsFlow.ts
import { Page } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

export class ProductsFlows {
  private productsPage: ProductsPage;

  constructor(page: Page) {
    this.productsPage = new ProductsPage(page);
  }

  /**
   * Waits for the products page to load
   */
  async waitForPageToLoad(): Promise<void> {
    const loaded = await this.productsPage.isLoaded();
    if (!loaded) {
      throw new Error('Products page did not load properly');
    }
  }

  /**
   * Checks if a product exists on the page
   * @param productName - Name of the product to check
   */
  async checkProductExists(productName: string): Promise<boolean> {
    return this.productsPage.hasProduct(productName);
  }

  /**
   * Verifies that a product exists and throws error if not
   * @param productName - Name of the product
   */
  async verifyProduct(productName: string): Promise<void> {
    await this.productsPage.verifyProductExists(productName);
  }

  /**
   * Returns the total number of products listed
   */
  async getTotalProducts(): Promise<number> {
    return this.productsPage.getProductCount();
  }
}

"use strict";
import { test, expect } from '@playwright/test';
import { LoginFlows } from '../flows/loginFlows';
import { ProductsFlows } from '../flows/productsFlows';
import { ENV } from '../config/env.config';
import { readExcelData } from '../utils/excelReader';


/* ✅ Load test data BEFORE defining tests */
const testData: any[] = readExcelData(
  ENV.paths.excel,
  'Users'
);

console.log('Resolved Excel Path:', ENV.paths.excel);


test.describe('SauceDemo Data Driven Tests', () => {

  for (const data of testData) {

    test(`${data.Scenario} - Verify product ${data.productName}`, async ({ page }) => {
      const loginFlows = new LoginFlows(page);
      const productsFlow = new ProductsFlows(page);

      await loginFlows.openURL(ENV.baseUrl);
      await loginFlows.login(data.username, data.password);

      await productsFlow.waitForPageToLoad();

      const totalProducts = await productsFlow.getTotalProducts();
      expect(totalProducts).toBeGreaterThan(0);

      await productsFlow.verifyProduct(data.productName);
    });

  }
});

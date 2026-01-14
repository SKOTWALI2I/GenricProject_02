import { Page, Locator, test } from '@playwright/test';
import {
  shouldScreenshotOnSuccess,
  shouldScreenshotOnFailure,
} from '../config/screenshot.config';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private async runStep<T>(
    stepName: string,
    action: () => Promise<T>
  ): Promise<T> {
    try {
      const result = await test.step(stepName, async () => {
        return await action();
      });

      if (shouldScreenshotOnSuccess()) {
        await this.takeScreenshot(`PASS - ${stepName}`);
      }

      return result;
    } catch (error) {
      if (shouldScreenshotOnFailure()) {
        await this.takeScreenshot(`FAIL - ${stepName}`);
      }
      throw error;
    }
  }

  private async takeScreenshot(name: string) {
    await test.info().attach(name, {
      body: await this.page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  }

  async goToURL(url: string) {
    return this.runStep(`Navigate to ${url}`, async () => {
      await this.page.goto(url);
    });
  }

  async getTitle(): Promise<string> {
    return this.runStep('Get page title', async () => {
      return await this.page.title();
    });
  }

  async isVisible(locator: string): Promise<boolean> {
    return this.runStep(`Check visibility: ${locator}`, async () => {
      return await this.page.locator(locator).isVisible();
    });
  }

  getBySelector(selector: string): Locator {
    return this.page.locator(selector);
  }
}

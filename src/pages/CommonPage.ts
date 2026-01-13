// CommonPage.ts
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CommonPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigateTo(linkText: string) {
    await this.page.getByRole('link', { name: linkText }).click();
  }
}

// LoginPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from '../config/BasePage';
import { fillField, clickElement } from '../utils/actions';
import { LoginLocators } from '../locators/login.locators';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
  get usernameInput(): Locator {
    return this.getBySelector(LoginLocators.usernameInput);
  }
  get passwordInput(): Locator {
    return this.getBySelector(LoginLocators.passwordInput);
  }
  get loginButton(): Locator {
    return this.getBySelector(LoginLocators.loginButton);
  }

  

  // ------------------ Field Methods ------------------

  async enterUsername(username: string) {
    await fillField(this.usernameInput, username);
  }

  async enterPassword(password: string) {
    await fillField(this.passwordInput, password);
  }

  async clickLogin() {
    await clickElement(this.loginButton);
  }

  async openURL(url: string) {
    await this.goToURL(url);
  }
}

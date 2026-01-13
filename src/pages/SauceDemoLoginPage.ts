// SauceDemoLoginPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { fillField, clickElement } from '../utils/actions';

// Centralized selectors for SauceDemo login page
export const SAUCEDEMO_LOGIN_SELECTORS = {
  usernameInput: 'input[data-test="username"]',
  passwordInput: 'input[data-test="password"]',
  loginButton: 'input[data-test="login-button"]',
};

export class SauceDemoLoginPage extends BasePage {
  get usernameInput(): Locator {
    return this.getBySelector(SAUCEDEMO_LOGIN_SELECTORS.usernameInput);
  }
  get passwordInput(): Locator {
    return this.getBySelector(SAUCEDEMO_LOGIN_SELECTORS.passwordInput);
  }
  get loginButton(): Locator {
    return this.getBySelector(SAUCEDEMO_LOGIN_SELECTORS.loginButton);
  }

  constructor(page: Page) {
    super(page);
  }

  async login(username: string, password: string) {
    await fillField(this.usernameInput, username);
    await fillField(this.passwordInput, password);
    await clickElement(this.loginButton);
  }
}

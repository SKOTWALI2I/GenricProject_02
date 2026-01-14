import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export class LoginFlows {
  private loginPage: LoginPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
  }

  /**
   * Combined login flow
   */
  async login(username: string, password: string) {
    await this.loginPage.enterUsername(username);
    await this.loginPage.enterPassword(password);
    await this.loginPage.clickLogin();
  }

  /**
   * Login only with username
   */
  async loginWithUsernameOnly(username: string) {
    await this.loginPage.enterUsername(username);
    await this.loginPage.clickLogin();
  }

  /**
   * Login only with password
   */
  async loginWithPasswordOnly(password: string) {
    await this.loginPage.enterPassword(password);
    await this.loginPage.clickLogin();
  }

  /**
   * Open URL
   */
  async openURL(url: string) {
    await this.loginPage.openURL(url);
  }
   
}

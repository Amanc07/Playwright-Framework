import { BasePage } from '../BasePage';
import { Page } from '@playwright/test';

export class LoginPage extends BasePage {
  private signInWithSSOButton;
  private emailInput;
  private passwordInput;
  private nextButton;
  private signInButton;
  private yesButton;

  constructor(page: Page) {
    super(page);
    this.signInWithSSOButton = page.getByTestId('sign-in-with-sso-button');
    this.emailInput = page.getByTestId('email-input');
    this.passwordInput = page.getByTestId('password-input');
    this.nextButton = page.getByTestId('next-button');
    this.signInButton = page.getByTestId('sign-in-button');
    this.yesButton = page.getByTestId('yes-button');
  }

  async clickSignInWithSSO() {
    await this.ui.assertElementVisible(this.signInWithSSOButton);
    await this.ui.click(this.signInWithSSOButton);
  }

  async enterEmail(email: string) {
    await this.ui.fill(this.emailInput, email);
    await this.ui.click(this.nextButton);
  }

  async enterPassword(password: string) {
    await this.ui.fill(this.passwordInput, password);
    await this.ui.click(this.signInButton);
  }

  async confirmStaySignedIn() {
    await this.ui.click(this.yesButton);
  }

  async signInWithSSO(email: string, password: string) {
    await this.goto();
    await this.clickSignInWithSSO();
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.confirmStaySignedIn();
  }
}

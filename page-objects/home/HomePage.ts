import { BasePage } from '../BasePage';
import { Page } from '@playwright/test';

export class HomePage extends BasePage {
  private homePageText;

  constructor(page: Page) {
      super(page);
      this.homePageText = page.getByTestId('home-page-identifier');
  }
  async verifyHomePageLoaded() {
    await this.waitForPageLoad();
    await this.ui.waitForVisible(this.homePageText);
  }
}

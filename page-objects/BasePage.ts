import { Page } from '@playwright/test';
import { InteractionUtils } from '../utils/interaction';

export class BasePage {
  protected page: Page;
  protected ui: InteractionUtils;

  constructor(page: Page) {
    this.page = page;
    this.ui = new InteractionUtils(page);
  }

  async goto() {
  const baseUrl = process.env.BASE_URL!;
  await this.ui.navigateTo(baseUrl);
}

  async waitForPageLoad() {
    await this.ui.waitForNetworkIdle();
  }
}
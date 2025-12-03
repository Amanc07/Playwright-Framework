import { test } from '@playwright/test';
import { LoginPage } from '../../page-objects/login/LoginPage';
import { HomePage } from '../../page-objects/home/HomePage';

test('Login with valid SSO credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);

  await loginPage.goto();
  await loginPage.clickSignInWithSSO();
  await loginPage.enterEmail(process.env.TEST_EMAIL!);
  await loginPage.enterPassword(process.env.TEST_PASSWORD!);
  await loginPage.confirmStaySignedIn();
  await homePage.verifyHomePageLoaded();
});

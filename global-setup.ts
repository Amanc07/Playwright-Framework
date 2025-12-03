import { chromium, FullConfig } from '@playwright/test';
import * as dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { LoginPage } from './page-objects/login/LoginPage';
import { HomePage } from './page-objects/home/HomePage';
dotenv.config();

const AUTH_DIR = path.join(process.cwd(), 'playwright', '.auth');

async function ensureAuthDir() {
  if (!fs.existsSync(AUTH_DIR)) fs.mkdirSync(AUTH_DIR, { recursive: true });
}

// Create a new authenticated session
async function createAuthSession(filePath: string, email: string, password: string, baseURL: string): Promise<void> {
  console.log(`global-setup: creating new auth session`);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    const loginPage = new LoginPage(page);
    await loginPage.signInWithSSO(email, password);

    await page.waitForURL((url) => url.toString().includes(baseURL), { timeout: 30_000 });

    // Save authenticated storage state
    await context.storageState({ path: filePath });
    console.log(`saved storage state to ${filePath}`);
  } catch (err) {
    console.error('auth flow failed:', err);
    throw err;
  } finally {
    await browser.close();
  }
}

export default async function globalSetup(config: FullConfig) {
  const baseURL = process.env.BASE_URL;
  const emailsString = process.env.TEST_EMAIL;
  const passwordsString = process.env.TEST_PASSWORD;
  const workers = config.workers ?? 1;

  if (!baseURL || !emailsString || !passwordsString) {
    console.warn('GLOBAL-SETUP: Missing BASE_URL, TEST_EMAIL, or TEST_PASSWORD in .env. Skipping auth creation.');
    return;
  }

  await ensureAuthDir();

  // (support comma-separated for multiple accounts)
  const emails = emailsString.split(',').map(e => e.trim());
  const passwords = passwordsString.split(',').map(p => p.trim());

  // Determine how many sessions to create
  const hasSingleCredential = emails.length === 1;
  const sessionsToCreate = hasSingleCredential ? 1 : Math.min(workers, emails.length);

  if (hasSingleCredential && workers > 1) {
    console.log(`global-setup: 📌 Single credential detected - creating 1 shared session for ${workers} worker(s)`);
  } else if (emails.length < workers) {
    console.warn(`global-setup: ⚠️  Only ${emails.length} credential(s) for ${workers} worker(s) - some workers will share sessions`);
  }

  // Create sessions
  for (let i = 0; i < sessionsToCreate; i++) {
    const filePath = path.join(AUTH_DIR, `user-${i}.json`);
    const email = emails[i] || emails[0];  // Fallback to first credential
    const password = passwords[i] || passwords[0];

    // Check if file exists and session is still valid
    const sessionValid = await isSessionValid(filePath, baseURL);

    if (sessionValid) {
      console.log(`global-setup: reusing valid session for worker ${i} (${email})`);
      continue;
    }

    // Session expired or doesn't exist - create new one
    if (fs.existsSync(filePath)) {
      console.log(`global-setup: deleting expired session -> ${filePath}`);
      fs.unlinkSync(filePath);
    }

    try {
      await createAuthSession(filePath, email, password, baseURL);
      console.log(`global-setup: created session for worker ${i} (${email})`);
    } catch (err) {
      console.error(`global-setup: failed to create session for worker ${i}`, err);
    }
  }
}

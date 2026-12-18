import { test, expect } from '@playwright/test';

/**
 * Stage 3: Log in once and save cookies + localStorage to a JSON file.
 * Security: Add `playwright/.auth.json` to `.gitignore`.
 */
test('login and save auth state', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('email').fill('test@gmail.com');
  await page.getByLabel('password').fill('test1234');
  await page.getByRole('button', { name: 'login' }).click();
  await expect(page.getByText('welcome !')).toBeVisible();

  await page.context().storageState({ path: 'playwright/.auth.json' });
});

import { test as setup, expect } from '@playwright/test';

/**
 * Stage 4: Setup file (`*.setup.ts`) matched by a `setup` project in playwright.config.*
 * Dependent browser projects run this once before their tests and reuse the saved state.
 */
setup('user authentication / cookie consent', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('cookie-consent-message')).toBeVisible();

  await page.getByRole('button', { name: 'Accept' }).click();
  await expect(page.getByText('Cookie Preference Saved')).toBeVisible();

  await page.context().storageState({ path: 'playwright/.auth.json' });
});

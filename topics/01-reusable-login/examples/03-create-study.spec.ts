import { test, expect } from '@playwright/test';

/**
 * Stage 3 (consumer): Reuse the saved browser state instead of logging in again.
 */
test.use({ storageState: 'playwright/.auth.json' });

test('create study', async ({ page }) => {
  await page.goto('/create');
  await page.getByRole('button', { name: 'create' }).click();
  await expect(page.getByText('create study')).toBeVisible();
});

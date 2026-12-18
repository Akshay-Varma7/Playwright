import { test, expect } from '@playwright/test';

/**
 * Reference example for this topic.
 * Note: Files inside `topics/` are for study/reference and are not run by
 * default (playwright.config.js targets `./tests`).
 */
test('example', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/.+/);
});

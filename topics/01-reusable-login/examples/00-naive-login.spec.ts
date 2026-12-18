import { test, expect } from '@playwright/test';

/**
 * Stage 0: Inline login directly inside a spec.
 * Problem: Hard to maintain and repeated in every test suite.
 */
test('login', async ({ page }) => {
  // Always await actions and assertions — they all return promises (with auto-waiting)
  await page.goto('/login');

  await page.getByLabel('email').fill('test@gmail.com');
  await page.getByLabel('password').fill('test1234');
  await page.getByRole('button', { name: 'login' }).click();

  // Note: asserting raw UI text is brittle because copy can change
  await expect(page.getByText('welcome')).toBeVisible();
});

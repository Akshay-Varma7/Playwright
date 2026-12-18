import type { Page } from '@playwright/test';

/**
 * Stage 1: Reusable login helper function.
 * DRY in code, NOT DRY in execution (still logs in via UI for every test).
 */
export const login = async (page: Page) => {
  await page.goto('/login');
  await page.getByLabel('email').fill('test@gmail.com');
  await page.getByLabel('password').fill('test1234');
  await page.getByRole('button', { name: 'login' }).click();
};

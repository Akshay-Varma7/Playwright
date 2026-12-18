import { test, expect } from '@playwright/test';
import { login } from './01-helper-login';

test('/login', async ({ page }) => {
  // Helper functions do not receive fixtures automatically — pass `page` explicitly
  await login(page);
  await expect(page.getByText('Welcome! filip')).toBeVisible();
});

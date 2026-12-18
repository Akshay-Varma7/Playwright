import { test } from '@playwright/test';
import { Login } from './02-pom-login';

test('login', async ({ page }) => {
  const login = new Login(page);
  await login.login();
});

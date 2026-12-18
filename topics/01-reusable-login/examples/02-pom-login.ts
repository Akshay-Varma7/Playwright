import { expect, type Page } from '@playwright/test';

/**
 * Stage 2: Page Object Model (POM) for the Login page.
 * Note: Selectors are not yet abstracted into class properties.
 * Drawback: Still repeats the full UI login flow in every test execution.
 */
export class Login {
  constructor(private page: Page) {}

  async login() {
    await this.page.goto('/login');
    await this.page.getByLabel('email').fill('test@gmail.com');
    await this.page.getByLabel('password').fill('test1234');
    await this.page.getByRole('button', { name: 'login' }).click();
    await expect(this.page.getByText('welcome !')).toBeVisible();
  }
}

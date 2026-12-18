# Playwright Fast-Revision Cheatsheet

One-page refresher across all topics in this repo.

---

## 1. Test Structure & Locators

- Organize with `test.describe()` → `test()` → `test.step()`.
- **Always `await`** actions & assertions (`goto`, `fill`, `click`, `expect`).
- Prefer resilient, user-facing locators: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByTestId`. Avoid brittle text/CSS selectors like `div:nth-child(...)`.

---

## 2. Reusable Login & Auth (`storageState`)

- Helper/POM = DRY **code**, still slow **execution** (Playwright clears cookies & `localStorage` between tests).
- Log in **once**, save state, reuse it (and **`.gitignore` the JSON!**):

```ts
// Save (inside a *.setup.ts file)
await page.context().storageState({ path: 'playwright/.auth.json' });

// Reuse (per spec or in playwright.config.* project `use:`)
test.use({ storageState: 'playwright/.auth.json' });

// Opt out for logged-out / redirect tests (fresh user)
test.use({ storageState: { cookies: [], origins: [] } });
```

- Best setup: add a `setup` project (`testMatch: /.*\.setup\.ts/`) and set `dependencies: ['setup']` on browser projects.

---

## 3. Custom Fixtures (`base.ts`)

3 reasons to extend Playwright's `test`:
1. **POMs as fixtures:** `dashboardPage: async ({ page }, use) => { await use(new DashboardPage(page)); }`
2. **Configurable options:** `user: [defaultObj, { option: true }]`
   - Configurable in **3 places**: global `use:`, project `use:`, and spec `test.use({})`.
3. **Shared setup/teardown:** override native fixtures (e.g., `page.on('pageerror', ...)`).

> Remember: `use` is **async** — always `await use(value)`.

---

## 4. Accessibility (`@axe-core/playwright`)

- Install: `npm install -D @axe-core/playwright` (runs in iframes automatically).
- Wrap in `test.step()` and attach violations **before** `expect(...)`:

```ts
const { violations } = await new AxeBuilder({ page })
  .withTags(['wcag2a', 'wcag2aa'])
  .analyze();

await testInfo.attach('accessibility-scan-results', {
  body: JSON.stringify(violations, null, 2),
  contentType: 'application/json',
});

expect(violations).toHaveLength(0);
```

- **Why axe-core > Lighthouse error count:** Lighthouse runs a subset of axe rules and hides some rules in `default-config.js` (e.g., `empty-heading`, `label-content-name-mismatch`).

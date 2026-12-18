# 02. Fixtures & Custom Test Architecture

> **Status:** 🟢 Covered | **TL;DR:** Fixtures give each test *everything it needs and nothing else* — letting you build your own clean test framework on top of Playwright's runner instead of scattering random imports and hooks across specs.

---

## Core Idea (30-Second Revision)

- **Native fixtures** (`page`, `request`, etc.) are injected by destructuring: `async ({ page }) => { ... }`. Playwright handles **setup and teardown** automatically per test.
- **Custom fixtures** use the exact same `{ ... }` interface as native fixtures, defined in a shared **base file** that exports extended `test` and `expect`.
- **Single source of truth:** Everything (POM wiring, config options, shared setup/teardown) is documented and extended in one base file instead of repeated imports in every spec.
- Side reminders from original notes: `waitFor`, and structuring tests with `describe` → `test` → `test.step`.

---

## 3 Core Reasons to Use Custom Fixtures

| # | Use Case | Without Custom Fixtures | With Custom Fixtures |
| --- | --- | --- | --- |
| **1** | **Move POMs into fixtures** | Repeat `new DashboardPage(page)` in every test | Request `{ dashboardPage }` directly — `use()` provides the instance |
| **2** | **Add configurable options to test runner** | Import static objects like `user` in many files | Define `user: [defaultObj, { option: true }]` and override via config or `test.use()` |
| **3** | **Automatic setup & teardown** | Copy `beforeAll` / `beforeEach` hooks into specs (e.g., `page.on()` JS error listeners) | Extend/override Playwright's built-in fixtures once in the base file |

---

## The 3 Places to Configure Fixture Options

Static/configuration options (like `user`) work identically to built-in Playwright options:

1. **Global config** — top-level `use:` in `playwright.config.*`
2. **Project config** — per-project `use:` inside `projects: [...]` in `playwright.config.*`
3. **Spec / describe override** — `test.use({ ... })` inside a `.spec.ts` file

```ts
// Override a custom fixture option inside a single spec file
test.use({
  user: {
    email: 'specific@email.com',
    password: '...',
  },
});
```

---

## Base File Architecture (Illustrative Pattern)

```ts
import { test as base, expect } from '@playwright/test';
import { DashboardPage } from './pages/dashboard.page';

type UserConfig = { email: string; password: string };

type MyFixtures = {
  dashboardPage: DashboardPage; // 1. POM fixture
  user: UserConfig;             // 2. Configurable option fixture
};

export const test = base.extend<MyFixtures>({
  // 1. POM provided via async `use(...)`
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  // 2. Static default value + `{ option: true }` makes it configurable
  user: [{ email: 'general@email.com', password: '...' }, { option: true }],

  // 3. Override a native fixture to add automatic setup/teardown (e.g. JS error checks)
  page: async ({ page }, use) => {
    const errors: Error[] = [];
    page.on('pageerror', (err) => errors.push(err));
    await use(page);
    expect(errors).toEqual([]);
  },
});

export { expect };
```

> **Note:** In specs, import `{ test, expect }` from your base file instead of `@playwright/test`.

---

## Common Gotchas & Mistakes

- **Forgetting `use` is async:** Always `await use(value)` inside a fixture definition.
- **Forgetting `{ option: true }`:** Without it, a fixture value cannot be overridden from `playwright.config.*` or `test.use()`.
- **Random imports vs fixture conventions:** Putting POMs and shared setup in the base file keeps every spec clean and idiomatic to Playwright.

---

## Revision Checklist

- [ ] What are the 3 reasons to create custom fixtures?
- [ ] What are the 3 places where Playwright options (and `{ option: true }` fixtures) can be configured?
- [ ] How does extending `page` eliminate repetitive `beforeEach` / `afterEach` error listeners?
- [ ] Why does a shared base file replace importing both Playwright and POMs separately in every spec?

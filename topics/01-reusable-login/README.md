# 01. Reusable Login & Auth State

> **Status:** 🟢 Covered | **TL;DR:** Abstracting login code keeps code DRY, but only `storageState` + a setup project keeps *test execution* DRY while preserving test isolation.

---

## Core Idea (30-Second Revision)

- Playwright **isolates every test** by clearing cookies and `localStorage` between tests.
- Moving login into a **helper function** or **POM** avoids duplicating code, **but** with 100 tests you still perform 100 UI logins.
- **Solution:** Log in **once** in a setup step, snapshot browser state (`storageState`) to `playwright/.auth.json`, and reuse it across tests.
- **Security:** `playwright/.auth.json` contains sensitive session data/tokens — always add it to `.gitignore`.
- **Clean-state tests:** For tests that *must* start logged out (e.g., `/home` redirects to `/login`), reset state explicitly with `test.use({ storageState: { cookies: [], origins: [] } })`.

---

## Progression Overview

| Stage | Approach | DRY Code? | DRY Execution? | Verdict | Files |
| --- | --- | :---: | :---: | --- | --- |
| **0** | Inline login in every spec | ❌ | ❌ | Starting point only | [`00-naive-login.spec.ts`](./examples/00-naive-login.spec.ts) |
| **1** | Extracted helper function `login(page)` | ✅ | ❌ | Simple, but slow at scale | [`01-helper-login.ts`](./examples/01-helper-login.ts), [`01-helper-login.spec.ts`](./examples/01-helper-login.spec.ts) |
| **2** | Page Object Model (`Login` class) | ✅ | ❌ | Better structure, still slow at scale | [`02-pom-login.ts`](./examples/02-pom-login.ts), [`02-pom-login.spec.ts`](./examples/02-pom-login.spec.ts) |
| **3** | One-time `storageState` saved to JSON | ✅ | ✅ | Fast — same idea as persistent browser login | [`03-storage-state-login.spec.ts`](./examples/03-storage-state-login.spec.ts), [`03-create-study.spec.ts`](./examples/03-create-study.spec.ts) |
| **4** | Dedicated `.setup.ts` project + dependencies | ✅ | ✅ | **Recommended production pattern** | [`04-auth.setup.ts`](./examples/04-auth.setup.ts) |

---

## Key Snippets

### Stage 3 — Save & Reuse `storageState`

```ts
// Save once after logging in
await page.context().storageState({ path: 'playwright/.auth.json' });

// Reuse in any spec file
test.use({ storageState: 'playwright/.auth.json' });
```

### Stage 4 — Wire Up a Setup Project in `playwright.config.ts`

```ts
projects: [
  {
    name: 'setup',
    testMatch: /.*\.setup\.ts/,
  },
  {
    name: 'chromium',
    use: {
      ...devices['Desktop Chrome'],
      storageState: './playwright/.auth.json',
    },
    dependencies: ['setup'], // Runs `setup` before `chromium`
  },
  // Repeat `storageState` + `dependencies` for firefox / webkit as needed
],
```

### Cookies & Redirect Gotcha (Logged-Out Tests)

Cookies carry auth state / session IDs and are sent on every request:

- **Expected (fresh user):** `/home` → redirects to `/login`
- **With leftover cookies:** `/home` → stays on `/home` (server thinks user is logged in)

Force a clean, unauthenticated browser context in specs that test redirects or login pages:

```ts
test.use({ storageState: { cookies: [], origins: [] } });
```

---

## Common Gotchas & Mistakes

- **Missing `await`:** `goto()`, `fill()`, `click()`, and `expect()` all return promises — always `await` them (Playwright auto-waits inside them).
- **Brittle text assertions:** `getByText('welcome')` breaks easily when UI copy changes. Prefer stable roles, labels, test IDs, or URLs.
- **Unabstracted selectors in POM:** In [`02-pom-login.ts`](./examples/02-pom-login.ts), locators are still hardcoded inside `login()` — in real projects, store them as class properties (`readonly emailInput = ...`).
- **Passing `page` to helpers:** Helper functions don't receive fixtures automatically — always pass `page` explicitly (`await login(page)`).
- **Forgetting `.gitignore`:** Never commit `playwright/.auth.json` or `playwright/.auth/`.

---

## Revision Checklist

- [ ] Why does Playwright wipe cookies/localStorage between tests?
- [ ] What is the drawback of helper/POM login even when code is DRY?
- [ ] What are the two lines to save and reuse `storageState`?
- [ ] How do you configure a `setup` project + `dependencies` in `playwright.config.*`?
- [ ] How do you opt *out* of `storageState` for a logged-out redirect test?

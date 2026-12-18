# 03. Accessibility Checks (axe-core)

> **Status:** 🟢 Covered | **TL;DR:** Integrate automated accessibility (a11y) checks directly into E2E tests and CI/CD using `@axe-core/playwright`, scoping to WCAG tags and attaching JSON violation reports to Playwright's HTML report.

---

## Core Idea (30-Second Revision)

- Use **`@axe-core/playwright`** instead of manually injecting axe scripts and calling `axe.run()`.
- The package:
  - Abstracts away low-level axe-core calls.
  - **Guarantees checks also run inside `<iframe>`s.**
- Wrap the scan inside **`test.step()`** so low-level axe evaluations stay readable in reports.
- Attach `violations` via **`testInfo.attach()`** so failures are easy to inspect in the HTML report (under *Attachments*).
- Ready to run automatically in **CI/CD**.

> **Setup note:** `@axe-core/playwright` is not yet installed in `package.json`. Install it before running the example:
> ```bash
> npm install -D @axe-core/playwright
> ```

---

## Core Pattern

```ts
import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

test('page is accessible', async ({ page }, testInfo) => {
  await page.goto('https://playwright.dev/');

  await test.step('check a11y', async () => {
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa']) // Limit to specific WCAG specs
      // .withRules([...])            // Optional: run specific rules
      .analyze();

    await testInfo.attach('accessibility-scan-results', {
      body: JSON.stringify(violations, null, 2),
      contentType: 'application/json',
    });

    expect(violations).toHaveLength(0);
  });
});
```

---

## Why `axe-core` Finds More Issues Than Google Lighthouse

Lighthouse is open source and uses **axe-core** (by Deque) under the hood, yet often reports fewer violations for the same page:

1. **Smaller rule set by default:** Calling `new AxeBuilder({ page }).analyze()` runs *all* available axe-core rules. Lighthouse only runs `wcag2a`, `wcag2aa`, plus a curated subset of checks.
2. **Hidden rules in Lighthouse config:** Even when using the same WCAG tags, Lighthouse's `default-config.js` hides/excludes specific rules such as:
   - `empty-heading`
   - `label-content-name-mismatch`

---

## Common Gotchas & Mistakes

- **Attaching *after* `expect()` fails:** If `expect(violations).toHaveLength(0)` throws first, `testInfo.attach(...)` won't run! Attach the JSON **before** the assertion (or in a `finally` block) so you always get the report when a check fails.
- **Unscoped scans:** Running `.analyze()` with no tags flags more than just WCAG 2.0 A/AA — use `.withTags(['wcag2a', 'wcag2aa'])` when matching baseline standards.
- **Syntax reminder:** `testInfo` is the **2nd argument** of the test callback: `async ({ page }, testInfo) => { ... }`.

---

## Examples in This Module

- [`examples/a11y.spec.ts`](./examples/a11y.spec.ts) — Full annotated example with `AxeBuilder`, `withTags`, `test.step`, and `testInfo.attach`.

---

## Revision Checklist

- [ ] Why use `@axe-core/playwright` instead of loading axe manually?
- [ ] How do you filter checks to WCAG 2.0 A & AA?
- [ ] Why should `testInfo.attach()` run before `expect(violations).toHaveLength(0)`?
- [ ] Why can `axe-core` report 3 issues where Lighthouse reports only 1?

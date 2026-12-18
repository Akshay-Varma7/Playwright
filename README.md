# Playwright Learning Notes

A modular, fast-revision repo for Playwright E2E testing.

- **Need a 60-second refresher?** Open [`CHEATSHEET.md`](./CHEATSHEET.md).
- **Want to revise a topic deeply?** Pick a module under [`topics/`](./topics/).
- **Adding a new topic?** Copy [`topics/_template/`](./topics/_template/).

---

## Topic Index

| # | Topic | Key Takeaway | Status |
| --- | --- | --- | --- |
| 01 | [Reusable Login & Auth State](./topics/01-reusable-login/README.md) | Inline → Helper → POM → `storageState` → `.setup.ts` project + cookie isolation | 🟢 |
| 02 | [Fixtures & Custom Test Architecture](./topics/02-fixtures/README.md) | POMs as fixtures, `{ option: true }` config in 3 places, base-file setup/teardown | 🟢 |
| 03 | [Accessibility Checks (axe-core)](./topics/03-accessibility/README.md) | `@axe-core/playwright`, WCAG tags, `testInfo.attach`, Lighthouse vs axe-core | 🟢 |

### Real-World Draft Examples

- [`examples/template-crud.spec.ts`](./examples/template-crud.spec.ts) — Draft CRUD spec showing `describe`, `beforeEach`, `test.step`, user-facing locators, and refactor notes.
- [`tests/example.spec.js`](./tests/example.spec.js) — Default runnable Playwright starter spec (targeted by `playwright.config.js`).

---

## Repository Layout

```text
Playwright/
├── README.md                  # Master topic index & workflow
├── CHEATSHEET.md              # 1-page ultra-fast revision sheet
├── playwright.config.js       # Test runner config (targets ./tests)
├── package.json               # npm scripts for running/debugging tests
├── tests/                     # Runnable tests (`npm test`)
├── examples/                  # Standalone real-world draft specs (reference)
└── topics/
    ├── _template/             # Copy this folder for any new topic
    ├── 01-reusable-login/     # README + progressive examples (00 -> 04)
    ├── 02-fixtures/           # README with architecture & config hierarchy
    └── 03-accessibility/      # README + axe-core spec example
```

> Files inside `topics/` and `examples/` are **reference modules** and are not executed by `npm test` (which only runs `./tests`).

---

## Quick Commands

```bash
# Init Playwright in a fresh repo (requires Node.js)
npm init playwright@latest

# Run tests & tools
npm test                 # Run tests in ./tests
npm run test:ui          # Interactive UI mode
npm run test:headed      # Run with visible browser
npm run test:debug       # Step-through debugger
npm run report           # Open last HTML report
```

---

## How to Add a New Topic (Modular Workflow)

1. Copy `topics/_template/` to `topics/XX-topic-name/` (zero-padded number, kebab-case).
2. Fill in `README.md` using the built-in sections: **TL;DR → Core Idea → Pattern → Gotchas → Checklist**.
3. Put code snippets in `topics/XX-topic-name/examples/`.
4. Add one row to the **Topic Index** above and (if useful) 2–3 bullets to [`CHEATSHEET.md`](./CHEATSHEET.md).

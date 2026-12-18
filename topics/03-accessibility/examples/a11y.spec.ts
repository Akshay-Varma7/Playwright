import { expect, test } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

/**
 * Reference example — requires: `npm install -D @axe-core/playwright`
 * Notice: `testInfo` is passed as the 2nd parameter to attach violation JSON
 * directly to the Playwright HTML report.
 */
test('this page is accessible', async ({ page }, testInfo) => {
  await page.goto('https://playwright.dev/');

  await test.step('check a11y', async () => {
    // Full scan (all axe-core rules):
    // const results = await new AxeBuilder({ page }).analyze();
    // console.log(results); // Full metadata object; we mainly care about `violations`

    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa']) // WCAG specifications
      // .withRules([])                // Optional: match specific rules (e.g. Lighthouse rules)
      .analyze();

    // Attach results BEFORE asserting so violations are still attached when the test fails
    await testInfo.attach('accessibility-scan-results', {
      body: JSON.stringify(violations, null, 2), // value, replacer, indent spaces
      contentType: 'application/json',
    });

    expect(violations).toHaveLength(0);
  });
});

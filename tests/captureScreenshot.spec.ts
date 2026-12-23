import { test } from '@playwright/test';

test('Take screenshots', async ({ page }) => {
  await page.goto('https://playwright.dev');

  // Visible area only
  await page.screenshot({ path: 'screenshots/page.png' });

  // Full scrollable page
  await page.screenshot({ path: 'screenshots/fullpage.png', fullPage: true });

  // A single element
  await page.getByRole('link', { name: 'Get started' })
    .screenshot({ path: 'screenshots/element.png' });
});
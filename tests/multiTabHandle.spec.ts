import { test, expect } from '@playwright/test';

test('Handle three tabs', async ({ context }) => {
  // Open three tabs yourself
  const tab1 = await context.newPage();
  const tab2 = await context.newPage();
  const tab3 = await context.newPage();

  await tab1.goto('https://playwright.dev');
  await tab2.goto('https://www.google.com');
  await tab3.goto('https://www.wikipedia.org');

  await expect(tab1).toHaveTitle(/Playwright/);
  await expect(tab2).toHaveTitle(/Google/);
  await expect(tab3).toHaveTitle(/Wikipedia/);

  await tab1.bringToFront(); // only needed to show it on screen
  await tab3.close();
});
import { chromium, expect, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  // ... login steps, then save state
      await page.goto('https://shop.qaautomationlabs.com');
      await page.getByPlaceholder('Email').fill('demo@demo.com');
      await page.getByPlaceholder('Password').fill('demo');
      await page.getByRole('button',{name:'login'}).click();
      await page.waitForURL('https://shop.qaautomationlabs.com/shop.php');
      await expect (page.getByRole('button',{name:'Logout'})).toBeVisible();      
  await page.context().storageState({ path: 'storageState.json' });
  await browser.close();
}
export default globalSetup;
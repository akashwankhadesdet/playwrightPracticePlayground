import { test, expect } from '@playwright/test';
import path from 'path';

test('Validate the file should get downloaded', async ({ page }) => {
  await page.goto('https://testing.qaautomationlabs.com/file-download.php');

  const input = page.getByPlaceholder('Type your text here...');
  await input.fill('Validating that the this file should get downloaded');

  await page.getByRole('button', { name: 'Generate File' }).click();

  const downloadLink = page.getByTestId('download-link');
  await expect(downloadLink).toBeVisible();

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    downloadLink.click(),
  ]);

  const filePath = path.join(__dirname, 'downloads', download.suggestedFilename());
  await download.saveAs(filePath);

  console.log('Saved to:', filePath);
  console.log('Failure:', await download.failure()); // null means success
  expect(download.suggestedFilename()).toMatch(/\.txt$/);
});
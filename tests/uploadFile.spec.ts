import {test, expect} from '@playwright/test'


test.only('Validate the file should get uploaded', async({page}) =>{

    await page.goto('https://testing.qaautomationlabs.com/file-upload.php');

    await expect(page.getByText('File Upload Demo')).toBeVisible();

    await page.setInputFiles('[data-testid="upload-browse-btn"]', `C:\\Akash_practice\\Playwright_automation_practice_framework\\tests\\downloads\\myfile.txt`); 
    await expect(page.locator('[data-testid="upload-file-info"]')).toContainText('myfile.txt');
});
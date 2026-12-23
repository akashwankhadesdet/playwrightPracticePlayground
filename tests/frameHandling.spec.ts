import {test, expect} from '@playwright/test'

test('Verify User is able to click iframe Element', async({page})=> {

    await page.goto('https://testing.qaautomationlabs.com/iframe.php');
    await expect(page.getByText('IFrame Demo')).toBeVisible();

    const frame = page.frameLocator('[data-testid="iframe-frame-1"]');
    await frame.locator('[data-testid="iframe1-button"]').click();
    await expect(page.getByText('You have clicked on iframe 1 button')).toBeVisible();

})

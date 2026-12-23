import {test, expect} from '@playwright/test';

test('Problem Statement: CLick Edit button on Web table without using fragile Xpath', async({page})=>{

    await page.goto('https://testing.qaautomationlabs.com/web-table.php');

    await expect(page.getByText('Table Demo')).toBeVisible();

    const tableRow = page.getByRole('row').filter({hasText: 'Maria Garcia'});

    await tableRow.getByRole('button', { name: 'Edit'}).click();








})
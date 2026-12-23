import {test, expect} from '@playwright/test'

test.beforeEach(async({page})=>{

    await page.goto('https://testing.qaautomationlabs.com/javaScript-alert.php');
})

test.describe('Handeling the Java script Alert', ()=>{

    test('Verifyning JavaScript Alert Demo',async({page})=>{

        await expect(page.getByText('JavaScript Alert Demo')).toBeVisible();
        await expect(page.getByRole('button', {name: 'Show Alert'})).toBeVisible();

        // code to handle JS Alert
        page.on('dialog', dialog => dialog.accept());
        await page.getByRole('button', {name: 'Show Alert'}).click();

    })

    test('Verify of the handleing of Java script confirmation Popup',async({page}) =>{

        await expect(page.getByText('JavaScript Alert Demo')).toBeVisible();
        await expect(page.getByRole('button', {name: 'Show Confirm'})).toBeVisible();


        page.once('dialog', async dialog => {
            expect(dialog.type()).toBe('confirm');
            console.log('Popup message:', dialog.message());
            await dialog.dismiss(); // clicks OK
            });

            await page.getByRole('button', {name: 'Show Confirm'}).click();

            const output = page.getByTestId('alert-output');
            await expect(output).not.toBeEmpty(); // waits for the result to appear
            console.log('Result:', await output.textContent());
     
    })

    test('Verify the java script prompt', async({page}) =>{

        await expect(page.getByText('JavaScript Alert Demo')).toBeVisible();
        await expect(page.getByRole('button', {name: 'Show Prompt'})).toBeVisible();

        // page.on('dialog', d => d.dismiss());
        // await page.getByRole('button', { name: 'Show Prompt' }).click();

        page.on('dialog', d => d.accept('my text'));
        await page.getByRole('button', { name: 'Show Prompt' }).click();
    })

})


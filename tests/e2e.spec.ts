import {test, expect} from '@playwright/test';

test.use({storageState: "storageState.json"});

test('verify that the Mens-Wear Page should be opened', async({page})=>{

    await page.goto('https://shop.qaautomationlabs.com/mens-wear.php');
    await page.waitForURL('https://shop.qaautomationlabs.com/mens-wear.php');
    await expect (page.getByText('Mens Wear')).toBeVisible();
})

test('Verify that the user should be able to add the add elements into the shopping cart', async({page, context}) =>{

   
    await page.goto('https://shop.qaautomationlabs.com/mens-wear.php');
    await expect (page.getByText('Mens Wear')).toBeVisible();
    await expect(page.locator('//h5[text()="$200"]/ancestor::div[@class="product-item bg-light mb-4"]/descendant::button[text()=" Add to Cart"]')).toBeVisible();
    await page.locator('//h5[text()="$200"]/ancestor::div[@class="product-item bg-light mb-4"]/descendant::button[text()=" Add to Cart"]').click();
    await expect (page.locator('[data-testid="header-cart-link"]')).toBeVisible();
    await page.locator('[data-testid="header-cart-link"]').click();
    await expect(page.getByText('Total: $200')).toBeVisible();
    await expect(page.getByTestId('proceed-to-checkout-btn')).toBeVisible();
    await expect(page.getByText('Cart Summary')).toBeVisible();

    
    //Validate that the cart total & element should be expected.

    await expect(page.locator('//table[@data-testid="cart-table"]/tbody')).toHaveCount(1);
    await expect(page.locator('//td[@data-testid="cart-item-total-23"]')).toHaveText('$200');
    await page.getByTestId('proceed-to-checkout-btn').click();

    // validate and fill checkout page 

    await expect(page.getByText('Checkout')).toBeVisible();
    await expect(page.getByPlaceholder('Enter First Name')).toBeVisible();
    await page.getByPlaceholder('Enter First Name').fill('test_FirstName');
    await expect(page.getByPlaceholder('Enter Middle Name')).toBeVisible();
    await page.getByPlaceholder('Enter Middle Name').fill('test_MiddleName');
    await expect(page.getByPlaceholder('Enter Last Name')).toBeVisible();
    await page.getByPlaceholder('Enter Last Name').fill('test_LastName');
    await expect(page.getByPlaceholder('example@email.com')).toBeVisible();
    await page.getByPlaceholder('example@email.com').fill('test@gmail.com');
    await expect(page.getByPlaceholder('9876543210')).toBeVisible();
    await page.getByPlaceholder('9876543210').fill('1111111111');
    await expect(page.getByPlaceholder('Enter Address')).toBeVisible();
    await page.getByPlaceholder('Enter Address').fill('testing, Billing Address');
    await expect(page.getByPlaceholder('Enter State')).toBeVisible();
    await page.getByPlaceholder('Enter State').fill('test_State');
    await expect(page.getByPlaceholder('Enter City')).toBeVisible();
    await page.getByPlaceholder('Enter City').fill('test_City');
    await expect(page.getByPlaceholder('Enter Pin Code')).toBeVisible();
    await page.getByPlaceholder('Enter Pin Code').fill('123456');
    await expect(page.getByRole('button',{name:'Continue'})).toBeVisible();
    await page.getByRole('button',{name:'Continue'}).click();
    await expect(page.locator('//h5/span[text()="Confirm Details"]')).toBeVisible();
    await expect(page.getByTestId('place-order-btn')).toBeVisible();
    await page.getByTestId('place-order-btn').click();
    await expect(page.getByText('Thank You for Your Order!')).toBeVisible();
    await expect(page.getByTestId('shop-again-btn')).toBeVisible();
    await expect(page.getByTestId('header-cart-count')).toBeVisible();
    await page.getByTestId('header-cart-count').click();
    await expect(page.getByText('Your Cart is Empty')).toBeVisible();


})
import {test, expect} from '../src/fixtures/setup'

test('Verify the login module using playwright fixtures', async({loginPage})=>{

    await loginPage.goto();
    await loginPage.login('demo@demo.com','demo');
})
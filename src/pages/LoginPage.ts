import { Page, expect } from '@playwright/test'

export class LoginPage{

    constructor(private page: Page){ }

    async goto()
    {

        await this.page.goto('https://shop.qaautomationlabs.com/');
    }

    async login(email: string, password: string)
    {
        await expect(this.page.getByPlaceholder('Email')).toBeVisible();
        await expect(this.page.getByPlaceholder('Password')).toBeVisible();
        await this.page.getByPlaceholder('Email').fill(email);
        await this.page.getByPlaceholder('Password').fill(password);
        await this.page.getByRole('button', {name: 'login'}).click();
        await this.page.waitForURL('https://shop.qaautomationlabs.com/shop.php');
        await expect (this.page.getByRole('button',{name:'Logout'})).toBeVisible(); 
    }


}
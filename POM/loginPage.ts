import { Page, Locator } from '@playwright/test';

export class LoginPage {
    page: Page;
    userName: Locator;
    password: Locator;
    login: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userName = this.page.getByRole('textbox', { name: 'Username or Email Address' })
        this.password = this.page.getByRole('textbox', { name: 'Password' })
        this.login = this.page.getByRole('button', { name: 'Log in' });
    }


    async goto() {
        await this.page.goto('/wp-login.php');
    }

    async fillUserName(username:string){
        await this.userName.fill(username);
    }
    async fillPass(password:string){
        await this.password.fill(password);
    }

    async clickLogin(){
        await this.login.click();
    }





}

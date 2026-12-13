import {Page, Locator} from '@playwright/test'

export class Product {
    page:Page;
    addNewProduct:Locator;

    constructor(page:Page){
        this.page = page;
        this.addNewProduct = this.page.locator('#wpbody-content').getByRole('link', { name: 'Add new product' });
    } 
    async goto(){
        await this.page.goto('wp-admin/edit.php?post_type=product');
    }
    async clickAddNewProduct(){
        await this.addNewProduct.click();
    }
}

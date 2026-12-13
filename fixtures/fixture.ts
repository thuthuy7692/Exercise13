import { test as base } from '@playwright/test'
import { LoginPage } from '../POM/loginPage'
import { Product } from '../POM/product';
import { NewProduct } from '../POM/newProduct';
import { ProductDetail } from '../POM/productDetail';

type MyFixtures = {
    loginPage: LoginPage;
    product: Product
    newProduct: NewProduct;
    productDetail: ProductDetail;
}

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    product: async ({ page, loginPage }, use) => { 
        //Đăng nhập:
        await loginPage.goto();
        await loginPage.fillUserName(process.env.APP_USERNAME!);
        await loginPage.fillPass(process.env.APP_PASSWORD!);
        await loginPage.clickLogin();
        await page.waitForURL('**/wp-admin/**');
       //Mở trang Products:
        const product = new Product(page);
        await product.goto();
        //giao cho test:
        await use(product);
    },
    newProduct: async({page,product}, use)=>{
        const newProduct = new NewProduct(page);
        await  use(newProduct);

        // Teardown: xoá sản phẩm vừa tạo
        await product.goto();
        const productLink = page.getByText('[Ly Thi Thuy][K25]').first();
        if (await productLink.count() > 0) {
            await productLink.click();                                        // mở sản phẩm
            await page.getByRole('link', { name: 'Move to Trash' }).click();  // xoá
            await page.waitForURL(/trashed=1/);                               // chờ xoá xong
        }
    },
    productDetail: async ({ page }, use) => {
        await use(new ProductDetail(page));
    },
})
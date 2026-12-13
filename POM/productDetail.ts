import { Page, Locator } from '@playwright/test';

// Trang chi tiết sản phẩm ngoài shop (giao diện người dùng)
export class ProductDetail {
    page: Page;
    productTitle: Locator;
    regularPrice: Locator;
    salePrice: Locator;
    description: Locator;

    constructor(page: Page) {
        this.page = page;
        const summary = this.page.locator('.summary');
        this.productTitle = summary.locator('h1.product_title');
        // Giá gốc nằm trong <del> (gạch ngang), giá sale nằm trong <ins>
        this.regularPrice = summary.locator('.price del').first();
        this.salePrice = summary.locator('.price ins').first();
        this.description = this.page.locator('#tab-description');
    }
}

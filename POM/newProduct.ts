import { Page, Locator } from '@playwright/test';

export class NewProduct {
    page: Page
    productName: Locator;
    productDescription: Locator;
    productData: Locator;
    regularPrice: Locator;
    salePrice: Locator;
    productDataTooltip: Locator;
    productShort: Locator;
    productShortTooltip: Locator;
    botigaProduct: Locator;
    public: Locator;
    publishButton: Locator;
    publicTooltip: Locator;
    productImage: Locator;
    productImageTooltip: Locator;
    productGallery: Locator;
    productGalleryTooltip: Locator;
    productCategories: Locator;
    productTag: Locator;
    productTagTooltip: Locator;

    productBrands: Locator;
    productBrandsTooltip: Locator;

    descriptionEditor: Locator;
    productType: Locator;
    virtualCheckbox: Locator;
    downloadableCheckbox: Locator;
    productDataTabs: Locator;
    messageSuccess: Locator;
    viewProduct: Locator;


    constructor(page: Page) {
        this.page = page;
        this.productName = this.page.getByLabel('Product name', { exact: true });
        this.productDescription = this.page.locator('#postdivrich');
        this.productData = this.page.locator('#woocommerce-product-data');
        this.regularPrice = this.productData.getByLabel('Regular price');
        this.salePrice = this.page.locator('#_sale_price');


        this.productShort = this.page.locator('#postexcerpt');
        this.botigaProduct = this.page.locator('#botiga_metabox');
        this.public = this.page.locator('#submitdiv');
        this.publishButton = this.public.getByRole('button', { name: 'Publish' });
        this.publicTooltip = this.page.locator('#submitdiv').getByRole('button', { name: 'Show or hide panel' });
        this.productImage = this.page.locator('#postimagediv');
        this.productImageTooltip = this.page.locator('#postimagediv').getByRole('button', { name: 'Show or hide panel' });
        this.productGallery = this.page.locator('#woocommerce-product-images');
        this.productGalleryTooltip = this.page.locator('#woocommerce-product-images').getByRole('button', { name: 'Show or hide panel' });
        this.productCategories = this.page.locator('#product_catdiv');
        this.productTag = this.page.locator('#tagsdiv-product_tag');
        this.productTagTooltip = this.page.locator('#tagsdiv-product_tag').getByRole('button', { name: 'Show or hide panel' });
        this.productBrandsTooltip = this.page.locator('#product_branddiv').getByRole('button', { name: 'Show or hide panel' });
        this.productBrands = this.page.locator('#product_branddiv');

        this.productDataTooltip = this.page.locator('#woocommerce-product-data').getByRole('button', { name: 'Show or hide panel' });
        this.productShortTooltip = this.page.locator('#postexcerpt').getByRole('button', { name: 'Show or hide panel' });

        this.descriptionEditor = this.page.frameLocator('#content_ifr').locator('body');
        this.productType = this.page.locator('#product-type');
        this.virtualCheckbox = this.productData.getByRole('checkbox', { name: 'Virtual' });
        this.downloadableCheckbox = this.productData.getByRole('checkbox', { name: 'Downloadable' });
        this.productDataTabs = this.productData.locator('ul.wc-tabs > li:visible');

        this.messageSuccess = this.page.locator('#message');
        this.viewProduct = this.messageSuccess.getByRole('link', { name: 'View Product' });

    }

    async clickProductDataTooltip() {
        await this.productDataTooltip.click()
    }

    async clickProductShortTooltip() {
        await this.productShortTooltip.click();
    }

    async clickPublicTooltip() {
        await this.publicTooltip.click();
    }

    async clickProductImageTooltip() {
        await this.productImageTooltip.click();
    }

    async clickProductGalleryTooltip() {
        await this.productGalleryTooltip.click();
    }

    async clickProductTagTooltip() {
        await this.productTagTooltip.click();
    }

    async clickProductBrandsTooltip() {
        await this.productBrandsTooltip.click();
    }

    async clickProductDataTab(tabName: string) {
        await this.productDataTabs.getByText(tabName, { exact: true }).click();
    }

    async fillProductName(productName: string) {
        await this.productName.fill(productName);
    }

    async fillProductdescription(description: string) {
        await this.descriptionEditor.fill(description);
    }

    async selectProductType(type: string) {
        await this.productType.selectOption(type);
    }

    async checkVirtual() {
        await this.virtualCheckbox.check();
    }

    // Product data: chọn loại sản phẩm + tick Virtual
    async selectProductData(type: string, isVirtual: boolean) {
        await this.selectProductType(type);
        if (isVirtual) {
            await this.virtualCheckbox.check();
        }
    }

    async fillPrice(regular: string, sale: string) {
        await this.regularPrice.fill(regular);
        await this.salePrice.fill(sale);
    }

    async clickPublicButton() {
        await this.publishButton.click();
    }

    async clickViewProduct(){
        await this.viewProduct.click();
    }


}

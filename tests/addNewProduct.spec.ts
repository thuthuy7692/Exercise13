import { expect } from '@playwright/test'
import { test } from '../fixtures/fixture'


test('PRODUCT-001: Verify UI trang trang tạo sản phẩm', async ({ page, loginPage, product, newProduct }) => {
    await product.clickAddNewProduct();
    await expect(page).toHaveURL(/\/wp-admin\/post-new\.php\?post_type=product/);


    await expect(newProduct.productName).toBeVisible();
    await expect(newProduct.productDescription).toBeVisible();
    await expect(newProduct.productData).toBeVisible();
    await expect(newProduct.productShort).toBeVisible();
    await expect(newProduct.botigaProduct).toBeVisible();

    await expect(newProduct.public).toBeVisible();
    await expect(newProduct.productImage).toBeVisible();
    await expect(newProduct.productGallery).toBeVisible();
    await expect(newProduct.productCategories).toBeVisible();
    await expect(newProduct.productTag).toBeVisible();
    await expect(newProduct.productBrands).toBeVisible();

    //Chờ trang tải xong, rồi mở sẵn các khối đang đóng (WordPress nhớ trạng thái đóng/mở theo tài khoản):
    await page.waitForLoadState('load');
    const panels = [
        newProduct.productData,
        newProduct.productShort,
        newProduct.public,
        newProduct.productImage,
        newProduct.productGallery,
        newProduct.productTag,
        newProduct.productBrands,
    ];
    for (const panel of panels) {
        if (!(await panel.locator('.inside').isVisible())) {
            await panel.getByRole('button', { name: 'Show or hide panel' }).click();
        }
        await expect(panel.locator('.inside')).toBeVisible();
    }

    //verify click vào các khối thì content collapse lại:
    await newProduct.clickProductDataTooltip();
    await expect(newProduct.productData.locator('.inside')).toBeHidden();

    await newProduct.clickProductShortTooltip();
    await expect(newProduct.productShort.locator('.inside')).toBeHidden();

    await newProduct.clickPublicTooltip();
    await expect(newProduct.public.locator('.inside')).toBeHidden();

    await newProduct.clickProductImageTooltip();
    await expect(newProduct.productImage.locator('.inside')).toBeHidden();

    await newProduct.clickProductGalleryTooltip();
    await expect(newProduct.productGallery.locator('.inside')).toBeHidden();

    await newProduct.clickProductTagTooltip();
    await expect(newProduct.productTag.locator('.inside')).toBeHidden();

    await newProduct.clickProductBrandsTooltip();
    await expect(newProduct.productBrands.locator('.inside')).toBeHidden();

    //verify visibility của các field quan trọng:
    //Mở lại Product data vì bước trên đã collapse
    await newProduct.clickProductDataTooltip();
    await expect(newProduct.productData.locator('.inside')).toBeVisible();

    await expect(newProduct.productName).toBeEnabled();
    await expect(newProduct.descriptionEditor).toBeVisible();
    await expect(newProduct.descriptionEditor).toBeEditable();

    //Dropdown đủ 4 options
    await expect(newProduct.productType).toBeVisible();
    await expect(newProduct.productType).toBeEnabled();
    await expect(newProduct.productType.locator('option')).toHaveText([
        'Simple product',
        'Grouped product',
        'External/Affiliate product',
        'Variable product',
    ]);

    //2 checkbox
    await expect(newProduct.virtualCheckbox).toBeVisible();
    await expect(newProduct.virtualCheckbox).toBeEnabled();
    await expect(newProduct.downloadableCheckbox).toBeVisible();
    await expect(newProduct.downloadableCheckbox).toBeEnabled();

    //6 tabs, click từng tab thì hiện field của tab đó
    const tabs = [
        { name: 'General', panel: '#general_product_data', field: '#_regular_price' },
        { name: 'Inventory', panel: '#inventory_product_data', field: '#_sku' },
        { name: 'Shipping', panel: '#shipping_product_data', field: '#_weight' },
        { name: 'Linked Products', panel: '#linked_product_data', field: 'text="Upsells"' },
        { name: 'Attributes', panel: '#product_attributes', field: 'button.add_custom_attribute' },
        { name: 'Advanced', panel: '#advanced_product_data', field: '#_purchase_note' },
    ];
    await expect(newProduct.productDataTabs).toHaveText(tabs.map(tab => tab.name));

    for (const tab of tabs) {
        await newProduct.clickProductDataTab(tab.name);
        const panel = page.locator(tab.panel);
        await expect(panel).toBeVisible();
        await expect(panel.locator(tab.field)).toBeVisible();
    }
})

test('PRODUCT-002: Verify tạo và hiển thị thành công sản phẩm', async ({ page, product, newProduct, productDetail }) => {
    const productName = '[Ly Thi Thuy][K25] Full stack Automation QA với playwright typescript';
    const description = 'Sản phẩm tạo từ code automation của học viên';

    // Step 1: tạo sản phẩm và publish
    await product.clickAddNewProduct();
    await newProduct.fillProductName(productName);
    await newProduct.fillProductdescription(description);
    await newProduct.selectProductData('Simple product', true);
    await newProduct.fillPrice('1000', '850');
    await newProduct.clickPublicButton();
    await expect(newProduct.messageSuccess).toContainText('Product published');

    // Step 2: click View product -> trang người dùng hiển thị đúng thông tin đã tạo
    await newProduct.clickViewProduct();
    await expect(page).not.toHaveURL(/wp-admin/);
    await expect(productDetail.productTitle).toHaveText(productName);
    await expect(productDetail.regularPrice).toContainText('1.000');
    await expect(productDetail.salePrice).toContainText('850');
    await expect(productDetail.description).toContainText(description);

    // Step 3: quay lại trang danh sách -> sản phẩm hiển thị trong danh sách
    await product.goto();
    await expect(page.getByRole('link', { name: productName, exact: true })).toBeVisible();
})

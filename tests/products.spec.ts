import { test, expect } from '../src/fixtures/testFixtures';
import { ProductsPage } from '../src/pages/ProductsPage';

test('should sort products by price from low to high', async ({ productsPage }) => {
    await expect(productsPage.pageTitle).toHaveText(ProductsPage.TITLE);

    const productCount = await productsPage.productItems.count();
    expect(productCount).toBeGreaterThan(1);

    await productsPage.sortByPriceLowToHigh();

    await expect(productsPage.sortDropdown).toHaveValue(ProductsPage.PRICE_LOW_TO_HIGH);
    await expect(async () => {
        const prices = await productsPage.getDisplayedPrices();

        expect(prices).toHaveLength(productCount);
        expect(prices).toEqual([...prices].sort((a, b) => a - b));
    }).toPass({ timeout: 5000 });
});

test('should update cart badge when products are added and removed', async ({ productsPage }) => {
    const firstProduct = 'Sauce Labs Backpack';
    const secondProduct = 'Sauce Labs Bike Light';

    await productsPage.addProductToCart(firstProduct);
    await productsPage.addProductToCart(secondProduct);
    await expect(productsPage.header.cartBadge).toHaveText('2');

    await productsPage.removeProductFromCart(firstProduct);
    await expect(productsPage.header.cartBadge).toHaveText('1');
});

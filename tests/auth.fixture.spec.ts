import { test, expect } from '../src/fixtures/testFixtures';
import { ProductsPage } from '../src/pages/ProductsPage';

test('should open the products page with the saved authentication state', async ({ page, productsPage }) => {
    await expect(page).toHaveURL(ProductsPage.URL);
    await expect(productsPage.pageTitle).toBeVisible();
    await expect(productsPage.pageTitle).toHaveText(ProductsPage.TITLE);
});

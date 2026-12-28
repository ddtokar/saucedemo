import { test, expect } from '../../src/fixtures/testFixtures';

import { CheckoutCompletePage } from '../../src/pages/CheckoutCompletePage';
import { CheckoutInformationPage } from '../../src/pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../../src/pages/CheckoutOverviewPage';
import {CartPage} from "../../src/pages/CartPage";

test('should complete checkout for two products', async ({ page, productsPage }) => {
    const firstProduct = 'Sauce Labs Backpack';
    const secondProduct = 'Sauce Labs Bike Light';
    const customer = { firstName: 'Test', lastName: 'Customer', postalCode: '12345' };

    const cartPage = new CartPage(page);
    const informationPage = new CheckoutInformationPage(page);
    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    const firstPriceInCents = await productsPage.getProductPriceInCents(firstProduct);
    const secondPriceInCents = await productsPage.getProductPriceInCents(secondProduct);
    await productsPage.addProductToCart(firstProduct);
    await productsPage.addProductToCart(secondProduct);

    await productsPage.header.openCart();
    await expect(page).toHaveURL(CartPage.URL);
    await expect(cartPage.productNames).toHaveText([firstProduct, secondProduct]);

    await cartPage.startCheckout();
    await expect(page).toHaveURL(CheckoutInformationPage.URL);
    await informationPage.fillCustomerDetails(customer);
    await informationPage.continueToOverview();

    await expect(page).toHaveURL(CheckoutOverviewPage.URL);
    expect(await overviewPage.getItemTotalInCents()).toBe(firstPriceInCents + secondPriceInCents);

    await overviewPage.finishOrder();
    await expect(page).toHaveURL(CheckoutCompletePage.URL);
    await expect(completePage.confirmationMessage).toHaveText('Thank you for your order!');
});

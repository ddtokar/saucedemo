import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';

test('should open login page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await expect(loginPage.getLoginButton()).toBeVisible();
});

test('should log in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(ProductsPage.URL);
    await expect(productsPage.pageTitle).toHaveText(ProductsPage.TITLE);
    await expect(productsPage.pageTitle).toBeVisible();
});

interface InvalidLoginCase {
    scenario: string;
    username: string;
    password: string;
    expectedError: string;
}

const invalidLoginCases: readonly InvalidLoginCase[] = [
    {
        scenario: 'user is locked out',
        username: 'locked_out_user',
        password: 'secret_sauce',
        expectedError: 'Epic sadface: Sorry, this user has been locked out.',
    },
    {
        scenario: 'password is invalid',
        username: 'standard_user',
        password: 'wrong_password',
        expectedError: 'Epic sadface: Username and password do not match any user in this service',
    },
    {
        scenario: 'username and password are empty',
        username: '',
        password: '',
        expectedError: 'Epic sadface: Username is required',
    },
];

for (const { scenario, username, password, expectedError } of invalidLoginCases) {
    test(`should show an error when ${scenario}`, async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.open();
        await loginPage.login(username, password);

        await expect(loginPage.getErrorMessage()).toBeVisible();
        await expect(loginPage.getErrorMessage()).toHaveText(expectedError);
    });
}
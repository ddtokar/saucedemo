    import { test as setup, expect } from '@playwright/test';
    import { AUTH_STATE_PATH } from '../src/fixtures/authState';
    import { LoginPage } from '../src/pages/LoginPage';
    import { ProductsPage } from '../src/pages/ProductsPage';
    
    function getRequiredEnv(name: string): string {
        const value = process.env[name];
        if (!value?.trim()) {
            throw new Error(`Missing required environment variable: ${name}. See "Environment variables" in README.md.`);
        }
        return value;
    }
    
    setup('authenticate', async ({ page }   ) => {
        const username = getRequiredEnv('SAUCE_USERNAME');
        const password = getRequiredEnv('SAUCE_PASSWORD');
        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
    
        await loginPage.open();
        await loginPage.login(username, password);
    
        await expect(page).toHaveURL(ProductsPage.URL);
        await expect(productsPage.pageTitle).toHaveText(ProductsPage.TITLE);
    
        await page.context().storageState({ path: AUTH_STATE_PATH });
    });

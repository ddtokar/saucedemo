import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

test('should open login page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await expect(loginPage.getLoginButton()).toBeVisible();
});
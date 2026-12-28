import { test as base } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { AUTH_STATE_PATH } from './authState';

interface AuthenticatedFixtures {
  productsPage: ProductsPage;
}

export const test = base.extend<AuthenticatedFixtures>({
  // Set here rather than in the config, so tests importing from '@playwright/test' stay unauthenticated.
  storageState: AUTH_STATE_PATH,

  productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page);
    await productsPage.open();
    await use(productsPage);
  },
});

export { expect } from '@playwright/test';

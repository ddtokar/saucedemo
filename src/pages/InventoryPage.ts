import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  static readonly URL = '/inventory.html';
  static readonly TITLE = 'Products';

  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.pageTitle = page.getByTestId('title');
  }
}

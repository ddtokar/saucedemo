import type { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  private readonly root: Locator;

  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.root = page.getByTestId('header-container');
    this.cartBadge = this.root.getByTestId('shopping-cart-badge');
  }
}

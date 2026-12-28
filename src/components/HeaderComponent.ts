import type { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  private readonly root: Locator;
  private readonly cartLink: Locator;

  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.root = page.getByTestId('header-container');
    this.cartLink = this.root.getByTestId('shopping-cart-link');
    this.cartBadge = this.root.getByTestId('shopping-cart-badge');
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}

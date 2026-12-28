import type { Locator, Page } from '@playwright/test';

export class CartPage {
  static readonly URL = '/cart.html';

  private readonly root: Locator;
  private readonly checkoutButton: Locator;

  readonly productNames: Locator;

  constructor(page: Page) {
    this.root = page.getByTestId('cart-contents-container');
    this.checkoutButton = this.root.getByTestId('checkout');
    this.productNames = this.root.getByTestId('inventory-item-name');
  }

  async startCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}

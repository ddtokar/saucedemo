import type { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  static readonly URL = '/checkout-complete.html';

  private readonly root: Locator;

  readonly confirmationMessage: Locator;

  constructor(page: Page) {
    this.root = page.getByTestId('checkout-complete-container');
    this.confirmationMessage = this.root.getByTestId('complete-header');
  }
}

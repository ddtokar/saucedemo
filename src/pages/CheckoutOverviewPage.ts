import type { Locator, Page } from '@playwright/test';
import { parsePriceToCents } from '../utils/money';

export class CheckoutOverviewPage {
  static readonly URL = '/checkout-step-two.html';

  private readonly root: Locator;
  private readonly itemTotal: Locator;
  private readonly finishButton: Locator;

  constructor(page: Page) {
    this.root = page.getByTestId('checkout-summary-container');
    this.itemTotal = this.root.getByTestId('subtotal-label');
    this.finishButton = this.root.getByTestId('finish');
  }

  async getItemTotalInCents(): Promise<number> {
    const text = await this.itemTotal.innerText();
    return parsePriceToCents(text.replace('Item total: ', ''));
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }
}

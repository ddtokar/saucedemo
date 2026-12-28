import type { Locator, Page } from '@playwright/test';
import { FooterComponent } from '../components/FooterComponent';

export class ProductsPage {
  static readonly URL = '/inventory.html';
  static readonly TITLE = 'Products';

  private readonly root: Locator;

  readonly pageTitle: Locator;
  readonly productItems: Locator;
  readonly footer: FooterComponent;

  constructor(private readonly page: Page) {
    this.root = page.getByTestId('inventory-container');

    // The title is rendered in the page header, outside the products root.
    this.pageTitle = page.getByTestId('title');
    this.productItems = this.root.getByTestId('inventory-item');
    this.footer = new FooterComponent(page);
  }

  async open(): Promise<void> {
    await this.page.goto(ProductsPage.URL);
  }
}

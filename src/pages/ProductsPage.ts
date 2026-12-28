import type { Locator, Page } from '@playwright/test';
import { FooterComponent } from '../components/FooterComponent';
import { HeaderComponent } from '../components/HeaderComponent';
import { parsePriceToCents } from '../utils/money';

export class ProductsPage {
  static readonly URL = '/inventory.html';
  static readonly TITLE = 'Products';
  static readonly PRICE_LOW_TO_HIGH = 'lohi';

  private readonly root: Locator;
  private readonly productPrices: Locator;

  readonly pageTitle: Locator;
  readonly sortDropdown: Locator;
  readonly productItems: Locator;
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;

  constructor(private readonly page: Page) {
    this.root = page.getByTestId('inventory-container');

    // The title and sorting are rendered in the page header, outside the products root.
    this.pageTitle = page.getByTestId('title');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.productItems = this.root.getByTestId('inventory-item');
    this.productPrices = this.productItems.getByTestId('inventory-item-price');
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);
  }

  async open(): Promise<void> {
    await this.page.goto(ProductsPage.URL);
  }

  async sortByPriceLowToHigh(): Promise<void> {
    await this.sortDropdown.selectOption(ProductsPage.PRICE_LOW_TO_HIGH);
  }

  /** Returns prices in integer cents, in their current display order, without waiting for sorting to finish. */
  async getDisplayedPrices(): Promise<number[]> {
    const priceTexts = await this.productPrices.allInnerTexts();
    return priceTexts.map(parsePriceToCents);
  }

  async getProductPriceInCents(productName: string): Promise<number> {
    const priceText = await this.getProductItem(productName).getByTestId('inventory-item-price').innerText();
    return parsePriceToCents(priceText);
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.getProductItem(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    await this.getProductItem(productName).getByRole('button', { name: 'Remove' }).click();
  }

  private getProductItem(productName: string): Locator {
    return this.productItems.filter({ has: this.page.getByText(productName, { exact: true }) });
  }
}

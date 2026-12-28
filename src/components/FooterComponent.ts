import type { Locator, Page } from '@playwright/test';

export class FooterComponent {
  readonly root: Locator;

  constructor(page: Page) {
    this.root = page.getByTestId('footer');
  }
}

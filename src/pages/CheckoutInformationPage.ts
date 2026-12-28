import type { Locator, Page } from '@playwright/test';

export interface CustomerDetails {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutInformationPage {
  static readonly URL = '/checkout-step-one.html';

  private readonly root: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    this.root = page.getByTestId('checkout-info-container');
    this.firstNameInput = this.root.getByTestId('firstName');
    this.lastNameInput = this.root.getByTestId('lastName');
    this.postalCodeInput = this.root.getByTestId('postalCode');
    this.continueButton = this.root.getByTestId('continue');
  }

  async fillCustomerDetails({ firstName, lastName, postalCode }: CustomerDetails): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }
}

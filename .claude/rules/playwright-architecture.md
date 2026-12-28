# Playwright Architecture Rules

## 1. Page Object Model

Every application page must have its own Page Object when it contains interactions or elements used by tests.

Page Objects own:
- Page-specific locators.
- Navigation methods.
- UI interaction methods.
- Page URL constants.
- Stable page-specific UI text constants.

Tests must not duplicate these details.

## 2. Locators

Never use page-specific locators directly in test files.

Avoid:
- page.getByTestId('title')
- page.locator('...')
- Hardcoded CSS or XPath selectors.

Instead, access elements through the owning Page Object.

Prefer getByTestId(), with the configured data-test attribute, or accessible role locators.

Expose readonly Locators when tests need to make assertions.

## 3. Page URLs and Stable UI Values

Centralize page-specific URLs and stable identifying text in the owning Page Object.

Example:

```typescript
class InventoryPage {
  static readonly URL = '/inventory.html';
  static readonly TITLE = 'Products';
}
```

Tests should reference these constants instead of repeating string literals.

Do not dynamically read actual UI content to construct expected values.

## 4. Assertions

Assertions belong in tests, not Page Objects.

Example:

```typescript
await expect(page).toHaveURL(InventoryPage.URL);
await expect(inventoryPage.pageTitle).toHaveText(InventoryPage.TITLE);
await expect(inventoryPage.pageTitle).toBeVisible();
```

Do not implement assertions inside Page Object methods.

## 5. Test Data Ownership

Distinguish page-specific configuration from test scenario expectations.

Keep the following in test data or test files:
- Login credentials.
- Expected validation errors.
- Expected product prices.
- Expected cart quantities.
- Scenario-specific input and output values.

Do not move every expected string into a Page Object.

Shared test data should be extracted only when reuse justifies it.

## 6. Maintainability

- Use a single source of truth for page-specific UI details.
- Do not duplicate selectors or navigation URLs across tests.
- Keep methods small and meaningful.
- Do not create generic BasePage classes without a concrete need.
- Avoid speculative abstractions.
- Preserve the existing project structure.

## 7. Locator Scoping and Component Boundaries

- Prefer scoped locators over page-wide searches when a meaningful component boundary exists.
- Each Page Object should define a root Locator when a stable, meaningful DOM container exists.
- Locate child elements relative to their owning container.
- Do not introduce artificial, fragile, or unnecessarily broad root selectors.
- Do not assume that all elements belonging to a page are located inside a single DOM container.
- Use separate scoped roots for distinct functional areas when appropriate.
- Model reusable UI regions (Header, Footer, Sidebar, Navigation) as separate Component Objects when their functionality is needed.
- Component Objects should encapsulate their own locators and interactions.
- Do not include elements owned by separate components in a Page Object's root scope.
- Use composition rather than inheritance to combine Page Objects and Component Objects.
- Inspect the actual DOM using Playwright MCP before selecting root containers or component boundaries.
- Prefer stable test IDs, accessible roles, and semantic locators.
- Avoid creating Component Objects for trivial elements that do not justify separate abstraction.

## 8. Before Implementing a Test

1. Identify the pages and components involved.
2. Reuse their existing Page Objects and Component Objects.
3. Inspect the actual DOM when introducing new locators or component boundaries.
4. Add missing locators or interactions to the appropriate owning object.
5. Use scoped locators where meaningful and practical.
6. Keep business assertions in the test.
7. Execute relevant tests and report results.
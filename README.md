### Observations

**Inconsistent punctuation in login error messages**

During login validation, I noticed that error messages use inconsistent punctuation:

- Locked-out user: the message ends with a period.
- Invalid password: the message has no trailing period.
- Empty username: the message has no trailing period.

The automated tests intentionally validate the application's current behavior and pass.

This inconsistency should be reviewed with the Product Owner or UX team to determine the expected punctuation standard. Once the requirement is clarified, the assertions can be updated accordingly.

### Environment variables

The authentication setup reads its credentials from two required variables:

| Variable | Description |
|---|---|
| `SAUCE_USERNAME` | SauceDemo username |
| `SAUCE_PASSWORD` | SauceDemo password |

**Local setup**

1. Install the dependencies and browsers:

   ```bash
   npm ci
   npx playwright install
   ```

2. Create `.env` from `.env.example`:

   ```bash
   # Linux, macOS, Git Bash, PowerShell
   cp .env.example .env

   # Windows Command Prompt
   copy .env.example .env
   ```

The example file contains SauceDemo's public demo credentials, so it works without changes. `playwright.config.ts` loads `.env` automatically. The file is ignored by Git; never commit it, and never put private credentials in `.env.example`.

**GitHub Actions**

Add `SAUCE_USERNAME` and `SAUCE_PASSWORD` as repository secrets under **Settings > Secrets and variables > Actions**. The workflow passes them to the test step.

If a variable is missing or empty, the setup fails with an error naming it, and the authenticated tests do not run. Login tests do not need these variables and still run. GitHub does not provide secrets to pull requests from forks, so those runs fail this way too.

### Authentication

Tests for pages behind the login start already authenticated, without logging in through the UI each time.

| Projects | Tests | Authentication |
|---|---|---|
| `setup` | `*.setup.ts` | Logs in and saves the browser state |
| `login-chromium`, `login-firefox` | `login.spec.ts` only | None: no setup and no saved state |
| `chromium`, `firefox` | All other `*.spec.ts` files | Depend on `setup` |

1. The `setup` project (`tests/auth.setup.ts`) logs in once per test run through `LoginPage`, using the credentials from the environment variables, and saves the browser state to `playwright/.auth/standard-user.json` using Playwright's `storageState` API.
2. The `chromium` and `firefox` projects depend on `setup`, so the state is regenerated automatically before their tests, both locally and in GitHub Actions. If the setup fails, their tests are skipped, but the Login tests still run.
3. The custom `test` in `src/fixtures/testFixtures.ts` loads that state into a new, isolated browser context for every test.

The state file is ignored by Git and must never be committed.

**Using the fixture**

Import `test` and `expect` from the fixtures file. `productsPage` is already authenticated and open:

```typescript
import { test, expect } from '../src/fixtures/testFixtures';
import { ProductsPage } from '../src/pages/ProductsPage';

test('products page is available', async ({ productsPage }) => {
    await expect(productsPage.pageTitle).toHaveText(ProductsPage.TITLE);
});
```

Tests that import from `@playwright/test` directly, such as the Login tests, start unauthenticated.

**Running tests**

```bash
# Complete suite
npx playwright test

# Login tests only (no setup, no credentials needed)
npx playwright test tests/login.spec.ts

# All authenticated tests (setup runs automatically)
npx playwright test --project=chromium --project=firefox

# One authenticated test file
npx playwright test tests/auth.fixture.spec.ts
```

**SauceDemo limitations**

- The session is a `session-username` cookie that expires 10 minutes after login and is not renewed by activity. If a run lasts longer than that, authenticated tests started later are redirected to the login page.
- Do not use `--no-deps` for authenticated tests: the saved state may be missing or expired.
- The cart is stored in `localStorage`, which `storageState` also captures. The setup must not add products to the cart, otherwise every test would start with them.

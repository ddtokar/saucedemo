import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

/* Variables that are already set, such as GitHub Actions secrets, take precedence over `.env`. */
dotenv.config({ path: path.resolve(__dirname, '.env'), quiet: true });

const LOGIN_TESTS = '**/login.spec.ts';
const API_TESTS = '**/tests/api/**/*.spec.ts';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html', 
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'https://www.saucedemo.com',

    /* The application exposes test hooks via `data-test` instead of the default `data-testid`. */
    testIdAttribute: 'data-test',

    /* Keep traces of failed tests only. See https://playwright.dev/docs/trace-viewer */
    trace: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'setup',
      testMatch: '**/*.setup.ts',
    },

    /* No browser and no authentication: these tests use only the `request` fixture. */
    {
      name: 'api',
      testMatch: API_TESTS,
      use: { baseURL: 'https://jsonplaceholder.typicode.com' },
    },

    /* Unauthenticated: Login tests must not depend on the authentication setup. */
    {
      name: 'login-chromium',
      testMatch: LOGIN_TESTS,
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'login-firefox',
      testMatch: LOGIN_TESTS,
      use: { ...devices['Desktop Firefox'] },
    },

    /* Authenticated: the saved state is loaded by the fixtures in `src/fixtures/testFixtures.ts`. */
    {
      name: 'chromium',
      testIgnore: [LOGIN_TESTS, API_TESTS],
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
    },

    {
      name: 'firefox',
      testIgnore: [LOGIN_TESTS, API_TESTS],
      use: { ...devices['Desktop Firefox'] },
      dependencies: ['setup'],
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

import { defineConfig, devices } from '@playwright/test';

// UI mode does not run setup projects by itself (see the Playwright docs on UI
// mode). Thus in UI mode a global setup starts the containers, and the "full"
// project has no dependency. The worker processes do not get the `--ui`
// argument, so the main process gives the mode to them in an environment variable.
if (process.argv.some((arg) => arg === '--ui' || arg.startsWith('--ui-'))) {
  process.env.PW_UI_MODE = '1';
}
const uiMode = process.env.PW_UI_MODE === '1';

/**
 * Playwright configuration for the "Deploy or Die" demo.
 * See https://playwright.dev/docs/test-configuration.
 *
 * The projects divide the tests into two groups:
 *   - "mocked"      — tests that replace the API with `page.route`. These are fast.
 *   - "full"        — tests that use the full stack: the real backend and a real database.
 *
 * Only "full" depends on the "containers" setup project. Thus
 * `--project=mocked` starts no containers, and `--project=full` starts
 * them first and stops them at the end. In UI mode a global setup starts
 * the containers instead, see above.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,

  // New in 1.62: retries run one after the other at the end of the test run.
  // A test that fails only because of parallel load thus becomes easy to find.
  retryStrategy: 'isolated',

  workers: process.env.CI ? 2 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: 'http://localhost:3000',

    // New in 1.63: the trace records the accessibility tree and the screen
    // content in addition to the DOM. The trace viewer shows all three.
    trace: {
      mode: 'on',
      snapshots: { dom: true, aria: true, screen: true },
    },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  globalSetup: uiMode ? require.resolve('./playwright/ui-mode.global-setup') : undefined,

  // UI mode selects the first project by default. Thus "mocked" is first.
  projects: [
    {
      name: 'mocked',
      testIgnore: /full-stack\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'full',
      testMatch: /full-stack\.spec\.ts/,
      dependencies: uiMode ? [] : ['containers'],
      use: { ...devices['Desktop Chrome'] },
    },
    ...(uiMode
      ? []
      : [
          {
            name: 'containers',
            testDir: './playwright',
            testMatch: /containers\.setup\.ts/,
            teardown: 'containers-teardown',
          },
          {
            name: 'containers-teardown',
            testDir: './playwright',
            testMatch: /containers\.teardown\.ts/,
          },
        ]),
    {
      name: 'firefox',
      testIgnore: /full-stack\.spec\.ts/,
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      testIgnore: /full-stack\.spec\.ts/,
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile',
      testIgnore: /full-stack\.spec\.ts/,
      use: { ...devices['Pixel 8'] },
    },
  ],

  webServer: {
    command: 'pnpm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});

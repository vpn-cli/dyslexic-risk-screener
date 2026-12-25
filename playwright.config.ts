import { defineConfig, devices } from '@playwright/test'

const address = 'http://127.0.0.1:4310'
const inCI = Boolean(process.env.CI)

// Lets a clip play after a reload, before anything is pressed.
const chromium = { launchOptions: { args: ['--autoplay-policy=no-user-gesture-required'] } }

/** Tests the built app, so run `npm run build` first. */
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 2,
  retries: inCI ? 1 : 0,
  forbidOnly: inCI,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: inCI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: address,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'computer',
      use: { ...devices['Desktop Chrome'], ...chromium, viewport: { width: 1280, height: 800 } },
      // Sets its own narrow screens.
      testIgnore: /layout\.spec/,
    },
    {
      name: 'phone',
      use: { ...devices['Pixel 7'], ...chromium, viewport: { width: 360, height: 740 } },
      testIgnore: /(print|clips)\.spec/,
    },
    {
      // The engine of Safari, which every browser on an iPhone uses.
      name: 'iphone',
      use: devices['iPhone 15'],
      testIgnore: /(print|clips|layout)\.spec/,
    },
  ],
  webServer: {
    command: 'npm run preview',
    url: address,
    reuseExistingServer: !inCI,
  },
})

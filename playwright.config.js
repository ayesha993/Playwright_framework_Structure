// @ts-check
const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();

const baseURL = process.env.BASE_URL || 'https://example.com';
const headless = process.env.HEADLESS !== 'false';
const timeout = parseInt(process.env.TIMEOUT || '30000');
const retries = parseInt(process.env.RETRY_FAILED || '0');
const workers = parseInt(process.env.WORKERS || '4');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: retries,
  workers: process.env.CI ? 1 : workers,
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }],
    ['allure-playwright'],
    ['list'],
  ],
  use: {
    baseURL: baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], headless: headless },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], headless: headless },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], headless: headless },
    },
  ],

  // Uncomment and update when you have a development server
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});





const { defineConfig } = require('@playwright/test');
require('dotenv').config();

module.exports = defineConfig({
  testDir: './tests',

  timeout: 60000,

  retries: 0,

  reporter: [
    ['list'],
    ['allure-playwright', {
      detail: true,
      outputFolder: 'allure-results',
      suiteTitle: false
    }]
  ],

  use: {
    baseURL: process.env.BASE_URL,
    browserName: 'chromium',
    headless: false,

    launchOptions: {
      args: ['--start-maximized'],
      slowMo: 1000
    },

    viewport: null,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },

  outputDir: './screenshots'
});

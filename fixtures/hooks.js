const { test: base, expect } = require('@playwright/test');
const HomePage = require('../pages/homePage.js');
const SearchPage = require('../pages/searchPage.js');

/**
 * Custom fixtures for tests
 * Provides page objects and setup/teardown logic
 */
const test = base.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  searchPage: async ({ page }, use) => {
    const searchPage = new SearchPage(page);
    await use(searchPage);
  },
});

module.exports = { test, expect };


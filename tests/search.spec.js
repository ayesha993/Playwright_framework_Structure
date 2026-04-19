const { test, expect } = require('../fixtures/hooks.js');
const testData = require('../fixtures/testData.json');

test.describe('Search Page Tests', () => {
  test.beforeEach(async ({ searchPage }) => {
    await searchPage.navigateToSearch();
  });

  test('should perform search with valid keyword', async ({ searchPage }) => {
    const keyword = testData.searchKeywords[0];
    await searchPage.search(keyword);
    // Uncomment after updating selectors for your site
    // const resultsCount = await searchPage.getResultsCount();
    // expect(resultsCount).toBeGreaterThan(0);
  });

  test('should display results for multiple search keywords', async ({
    searchPage,
  }) => {
    for (const keyword of testData.searchKeywords) {
      await searchPage.search(keyword);
      // Uncomment after updating selectors
      // expect(await searchPage.areResultsDisplayed()).toBe(true);
    }
  });

  test('should handle search with special characters', async ({ searchPage }) => {
    const specialKeyword = '@#$%';
    await searchPage.search(specialKeyword);
    // Uncomment after updating selectors
    // const noResults = await searchPage.isNoResultsMessageShown();
    // expect(noResults).toBe(true);
  });

  test('should display no results message for non-existent item', async ({
    searchPage,
  }) => {
    const randomKeyword = `nonexistent_${Date.now()}`;
    await searchPage.search(randomKeyword);
    // Uncomment after updating selectors
    // expect(await searchPage.isNoResultsMessageShown()).toBe(true);
  });
});


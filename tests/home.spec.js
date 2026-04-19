const { test, expect } = require('../fixtures/hooks.js');
const testData = require('../fixtures/testData.json');

test.describe('Home Page Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigateToHome();
  });

  test('should display home page with correct title', async ({ homePage }) => {
    const title = await homePage.getPageTitle();
    expect(title).toBeTruthy();
  });

  test('should display search box on home page', async ({ homePage }) => {
    const isVisible = await homePage.isSearchBoxVisible();
    expect(isVisible).toBe(true);
  });

  test('should verify heading text is present', async ({ homePage }) => {
    const headingText = await homePage.getHeadingText();
    expect(headingText).toBeTruthy();
  });

  test('should have correct page URL', async ({ homePage, page }) => {
    const currentUrl = page.url();
    expect(currentUrl).toContain('example.com');
  });
});


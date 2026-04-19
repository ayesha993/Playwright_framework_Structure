const BasePage = require('./basePage.js');

class HomePage extends BasePage {
  // Selectors
  searchBox = 'input[placeholder*="search"]';
  searchButton = 'button[type="submit"]';
  resultsList = '.results-list';
  heading = 'h1';

  /**
   * Navigate to home page
   */
  async navigateToHome() {
    await this.goto('https://example.com');
    await this.waitForNavigation();
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Verify heading text
   */
  async getHeadingText() {
    return await this.getText(this.heading);
  }

  /**
   * Verify that search box is visible
   */
  async isSearchBoxVisible() {
    return await this.isVisible(this.searchBox);
  }
}

module.exports = HomePage;


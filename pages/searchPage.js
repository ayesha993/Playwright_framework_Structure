const BasePage = require('./basePage.js');

class SearchPage extends BasePage {
  // Selectors
  searchBox = 'input[placeholder*="search"]';
  searchButton = 'button[type="submit"]';
  resultsList = '.results-list';
  resultItem = '.result-item';
  noResultsMessage = '.no-results';
  filterDropdown = 'select[name="filter"]';

  /**
   * Navigate to search page
   */
  async navigateToSearch() {
    await this.goto('/search');
    await this.waitForNavigation();
  }

  /**
   * Perform a search
   */
  async search(keyword) {
    await this.fillInput(this.searchBox, keyword);
    await this.click(this.searchButton);
    await this.waitForNavigation();
  }

  /**
   * Get number of search results
   */
  async getResultsCount() {
    const results = await this.page.locator(this.resultItem).count();
    return results;
  }

  /**
   * Check if results are displayed
   */
  async areResultsDisplayed() {
    return await this.isVisible(this.resultsList);
  }

  /**
   * Check if no results message is shown
   */
  async isNoResultsMessageShown() {
    return await this.isVisible(this.noResultsMessage);
  }

  /**
   * Click on a specific result by index
   */
  async clickResultByIndex(index) {
    const results = this.page.locator(this.resultItem);
    await results.nth(index).click();
    await this.waitForNavigation();
  }

  /**
   * Filter results
   */
  async filterResults(filterValue) {
    await this.page.selectOption(this.filterDropdown, filterValue);
    await this.waitForNavigation();
  }
}

module.exports = SearchPage;


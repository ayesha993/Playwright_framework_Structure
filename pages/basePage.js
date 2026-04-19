/**
 * Base Page Object Model
 * Provides common methods for all page objects
 */
class BasePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a URL
   */
  async goto(path = '') {
    await this.page.goto(path);
  }

  /**
   * Wait for element visibility
   */
  async waitForElement(selector, timeout = 5000) {
    await this.page.waitForSelector(selector, { timeout });
  }

  /**
   * Click an element
   */
  async click(selector) {
    await this.page.click(selector);
  }

  /**
   * Fill input field
   */
  async fillInput(selector, text) {
    await this.page.fill(selector, text);
  }

  /**
   * Get text content
   */
  async getText(selector) {
    return await this.page.textContent(selector);
  }

  /**
   * Check if element is visible
   */
  async isVisible(selector) {
    return await this.page.isVisible(selector);
  }

  /**
   * Wait for navigation
   */
  async waitForNavigation() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Accept browser alert
   */
  async acceptAlert() {
    this.page.once('dialog', (dialog) => dialog.accept());
  }
}

module.exports = BasePage;


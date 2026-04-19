/**
 * Common helper utilities for tests
 */

/**
 * Get today's date in MM/DD/YYYY format
 */
function getTodayDate() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  const year = today.getFullYear();
  return `${month}/${day}/${year}`;
}

/**
 * Get date in specific format
 */
function getDateInFormat(offset = 0, format = 'MM/DD/YYYY') {
  const date = new Date();
  date.setDate(date.getDate() + offset);

  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();

  switch (format) {
    case 'MM/DD/YYYY':
      return `${month}/${day}/${year}`;
    case 'YYYY-MM-DD':
      return `${year}-${month}-${day}`;
    case 'DD-MM-YYYY':
      return `${day}-${month}-${year}`;
    default:
      return `${month}/${day}/${year}`;
  }
}

/**
 * Wait for a specific time in milliseconds
 */
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Convert date string to Date object
 */
function stringToDate(dateString) {
  return new Date(dateString);
}

/**
 * Format date object to string
 */
function formatDate(date, format = 'MM/DD/YYYY') {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();

  switch (format) {
    case 'MM/DD/YYYY':
      return `${month}/${day}/${year}`;
    case 'YYYY-MM-DD':
      return `${year}-${month}-${day}`;
    case 'DD-MM-YYYY':
      return `${day}-${month}-${year}`;
    default:
      return `${month}/${day}/${year}`;
  }
}

/**
 * Generate random email
 */
function generateRandomEmail() {
  const timestamp = Date.now();
  return `test_${timestamp}@example.com`;
}

/**
 * Generate random string
 */
function generateRandomString(length = 10) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate random number
 */
function generateRandomNumber(min = 1, max = 1000) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Retry a function with specified attempts
 */
async function retry(fn, retries = 3, delayMs = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === retries - 1) throw error;
      await wait(delayMs);
    }
  }
}

module.exports = {
  getTodayDate,
  getDateInFormat,
  wait,
  stringToDate,
  formatDate,
  generateRandomEmail,
  generateRandomString,
  generateRandomNumber,
  retry,
};


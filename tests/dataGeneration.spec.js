const { test, expect } = require('../fixtures/hooks.js');
const { generateUser, generateProduct, generateReview } = require('../utils/dataGenerator.js');
const { getTodayDate, generateRandomEmail } = require('../utils/helpers.js');

test.describe('Data Generation Examples', () => {
  test('should generate random user data', () => {
    const user = generateUser();
    expect(user).toHaveProperty('email');
    expect(user).toHaveProperty('password');
    expect(user.email).toMatch(/@/);
  });

  test('should generate random product data', () => {
    const product = generateProduct();
    expect(product).toHaveProperty('name');
    expect(product).toHaveProperty('price');
    expect(product).toHaveProperty('category');
    expect(parseFloat(product.price)).toBeGreaterThan(0);
  });

  test('should generate random review data', () => {
    const review = generateReview();
    expect(review).toHaveProperty('rating');
    expect(review).toHaveProperty('title');
    expect(review.rating).toBeGreaterThanOrEqual(1);
    expect(review.rating).toBeLessThanOrEqual(5);
  });

  test('should generate today date in correct format', () => {
    const today = getTodayDate();
    expect(today).toMatch(/\d{2}\/\d{2}\/\d{4}/);
  });

  test('should generate random email', () => {
    const email = generateRandomEmail();
    expect(email).toMatch(/@example.com$/);
  });

  test('should generate multiple random users with unique emails', () => {
    const user1 = generateUser();
    const user2 = generateUser();
    expect(user1.email).not.toBe(user2.email);
  });
});


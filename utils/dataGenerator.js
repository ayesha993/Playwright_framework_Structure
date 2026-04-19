const { faker } = require('@faker-js/faker');

/**
 * Generate fake user data using Faker
 */
function generateUser() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: faker.internet.password({ length: 12, memorable: false }),
    phone: faker.phone.number(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    zipCode: faker.location.zipCode(),
    country: faker.location.country(),
  };
}

/**
 * Generate fake product data
 */
function generateProduct() {
  return {
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: faker.commerce.price({ min: 10, max: 1000, dec: 2 }),
    category: faker.commerce.department(),
    sku: faker.string.alpha(10).toUpperCase(),
    stock: faker.number.int({ min: 0, max: 1000 }),
  };
}

/**
 * Generate fake order data
 */
function generateOrder() {
  return {
    orderId: faker.string.numeric(8),
    status: faker.helpers.arrayElement(['pending', 'processing', 'shipped', 'delivered']),
    total: faker.commerce.price({ min: 50, max: 5000, dec: 2 }),
    currency: faker.finance.currency().code,
    orderDate: faker.date.recent(),
    items: faker.number.int({ min: 1, max: 10 }),
  };
}

/**
 * Generate fake review data
 */
function generateReview() {
  return {
    rating: faker.number.int({ min: 1, max: 5 }),
    title: faker.lorem.sentence(),
    comment: faker.lorem.paragraph(),
    author: faker.person.fullName(),
    date: faker.date.recent(),
    verified: faker.datatype.boolean(),
  };
}

/**
 * Generate fake blog post data
 */
function generateBlogPost() {
  return {
    title: faker.lorem.sentence(),
    content: faker.lorem.paragraphs(3),
    author: faker.person.fullName(),
    date: faker.date.recent(),
    category: faker.helpers.arrayElement(['Technology', 'Business', 'Travel', 'Food']),
    tags: [faker.lorem.word(), faker.lorem.word(), faker.lorem.word()],
  };
}

/**
 * Generate search keywords
 */
function generateSearchKeywords() {
  return [
    faker.commerce.productName(),
    faker.lorem.word(),
    faker.commerce.department(),
  ];
}

module.exports = {
  generateUser,
  generateProduct,
  generateOrder,
  generateReview,
  generateBlogPost,
  generateSearchKeywords,
};


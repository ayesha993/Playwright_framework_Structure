# Playwright Test Automation Framework

A comprehensive test automation framework built with Playwright and JavaScript (ES Modules), featuring Page Object Model (POM) pattern, comprehensive utilities, and CI/CD integration.

## Features

✅ **Page Object Model (POM)** - Organized page interactions in reusable classes
✅ **Test Data Management** - JSON fixtures and Faker for dynamic data generation
✅ **Custom Utilities** - Helper functions for common operations (dates, random data, retries)
✅ **Multi-Browser Testing** - Support for Chromium, Firefox, and WebKit
✅ **Environment Configuration** - Support for dev, staging, and production environments
✅ **HTML Reports** - Built-in Playwright HTML reporting
✅ **CI/CD Integration** - GitHub Actions workflow for automated testing
✅ **Screenshots & Videos** - Automatic capture on test failures
✅ **Parallel Execution** - Run tests across multiple browsers and workers
✅ **Retry Logic** - Automatic retry on failed tests

## Project Structure

```
PW-TEST/
├── .github/
│   └── workflows/
│       └── playwright.yml          # CI/CD workflow
├── pages/
│   ├── basePage.js                 # Base page with common methods
│   ├── homePage.js                 # Home page object
│   └── searchPage.js               # Search page object
├── utils/
│   ├── helpers.js                  # Utility functions (dates, random data, retry)
│   └── dataGenerator.js            # Faker-based data generation
├── fixtures/
│   ├── testData.json               # Static test data
│   └── hooks.js                    # Custom fixtures & setup
├── tests/
│   ├── home.spec.js                # Home page tests
│   ├── search.spec.js              # Search page tests
│   └── dataGeneration.spec.js      # Data generation examples
├── reports/                        # Test reports (auto-generated)
├── .env                            # Environment variables (dev)
├── .env.staging                    # Environment variables (staging)
├── .env.prod                       # Environment variables (production)
├── playwright.config.js            # Playwright configuration
├── package.json                    # Dependencies & scripts
└── .gitignore                      # Git ignore rules
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd PW-TEST
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

## Configuration

### Environment Variables

Update `.env` file with your configuration:

```env
ENVIRONMENT=dev
BASE_URL=https://example.com
HEADLESS=true
TIMEOUT=30000
RETRY_FAILED=0
WORKERS=4
```

### Different Environments

- **Development**: `.env` (default)
- **Staging**: `.env.staging`
- **Production**: `.env.prod`

To use a specific environment:
```bash
# Copy environment file
cp .env.staging .env.local

# Run tests
npm test
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests with UI mode
```bash
npm run test:ui
```

### Run specific test file
```bash
npx playwright test tests/home.spec.js
```

### Run tests for specific browser
```bash
npx playwright test --project=chromium
```

### Run tests in parallel
```bash
npx playwright test --workers=4
```

## Page Object Model Usage

### Example: Using HomePage

```javascript
import { test, expect } from '../fixtures/hooks.js';

test('should verify home page', async ({ homePage }) => {
  await homePage.navigateToHome();
  const title = await homePage.getPageTitle();
  expect(title).toBeTruthy();
});
```

### Example: Using SearchPage

```javascript
import { test, expect } from '../fixtures/hooks.js';

test('should perform search', async ({ searchPage }) => {
  await searchPage.navigateToSearch();
  await searchPage.search('JavaScript');
  const count = await searchPage.getResultsCount();
  expect(count).toBeGreaterThan(0);
});
```

## Data Generation

### Using Test Data from JSON

```javascript
import testData from '../fixtures/testData.json' assert { type: 'json' };

test('search with predefined keywords', async ({ searchPage }) => {
  for (const keyword of testData.searchKeywords) {
    await searchPage.search(keyword);
  }
});
```

### Using Faker for Dynamic Data

```javascript
import { generateUser, generateProduct } from '../utils/dataGenerator.js';

test('create random user', () => {
  const user = generateUser();
  console.log(user); 
  // { firstName, lastName, email, password, phone, address, ... }
});
```

## Custom Utilities

### Date Helpers

```javascript
import { getTodayDate, getDateInFormat, formatDate } from '../utils/helpers.js';

getTodayDate();                    // "04/17/2026"
getDateInFormat(1);                // Tomorrow's date
getDateInFormat(0, 'YYYY-MM-DD');  // "2026-04-17"
```

### Random Data Generators

```javascript
import { 
  generateRandomEmail, 
  generateRandomString, 
  generateRandomNumber 
} from '../utils/helpers.js';

generateRandomEmail();     // "test_1618556789@example.com"
generateRandomString(10);  // "aB3cD9eF2g"
generateRandomNumber();    // 456
```

### Retry Logic

```javascript
import { retry } from '../utils/helpers.js';

await retry(async () => {
  await page.click(selector);
}, 3, 1000); // Try 3 times, wait 1s between attempts
```

## Reports

### View HTML Report

```bash
npm run test:report
```

Reports are generated in `playwright-report/` directory.

### Test Results Formats

- **HTML Report**: `playwright-report/index.html`
- **JSON Results**: `test-results/results.json`
- **JUnit XML**: `test-results/results.xml`

## CI/CD Integration

GitHub Actions workflow runs tests automatically:

- **On push** to main or develop branches
- **On pull requests** to main or develop
- **Nightly schedule** at 2 AM UTC

Tests run across:
- **Browsers**: Chromium, Firefox, WebKit
- **Node versions**: 18.x, 20.x

Results are published as test artifacts and check status.

## Best Practices

1. **Use Page Object Model** for all page interactions
2. **Keep selectors in page class** properties
3. **Use test data** from `testData.json` for static data
4. **Use Faker** for dynamic test data
5. **Avoid hardcoded values** in tests
6. **Add meaningful test descriptions**
7. **Use custom fixtures** for page objects
8. **Organize tests by page/feature**

## Troubleshooting

### "Cannot find module" errors
Ensure all dependencies are installed:
```bash
npm install
```

### Timeout errors
Increase timeout in `.env`:
```env
TIMEOUT=60000
```

### Selector not found
Update selectors in page objects to match your application.

### Tests hanging
Check if `webServer` is running or disable it in `playwright.config.js`.

## Contributing

1. Follow the existing structure
2. Use Page Object Model pattern
3. Add tests in appropriate spec files
4. Update test data as needed
5. Run tests before committing

## License

ISC

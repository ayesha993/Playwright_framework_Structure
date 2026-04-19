const { test, expect } = require('@playwright/test');

test('has title', async ({ page }) => {
  
    await page.goto('https://playwright.dev/'); 

    await page.goto('https://playwright.dev/');
    await page.getByRole('button', { name: 'Search (Ctrl+K)' }).click();
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    await page.getByRole('link', { name: 'Get started' }).click();
    await page.getByRole('button', { name: 'Search (Ctrl+K)' }).click();
    await page.getByRole('searchbox', { name: 'Search' }).fill('javascripts');
    await page.getByRole('searchbox', { name: 'Search' }).press('ArrowDown');
    await page.getByRole('searchbox', { name: 'Search' }).press('ArrowDown');
    await page.getByRole('searchbox', { name: 'Search' }).press('ArrowDown');
    await page.getByRole('searchbox', { name: 'Search' }).press('ArrowDown');
    await page.getByRole('searchbox', { name: 'Search' }).press('ArrowDown');
    await page.getByRole('searchbox', { name: 'Search' }).press('ArrowDown');
    await page.getByRole('searchbox', { name: 'Search' }).press('ArrowUp');
    await page.getByRole('searchbox', { name: 'Search' }).press('Enter');
    await page.getByRole('button', { name: 'Search (Ctrl+K)' }).click();
    await page.getByRole('searchbox', { name: 'Search' }).fill('pom');
    await page.getByRole('searchbox', { name: 'Search' }).press('Enter');

});

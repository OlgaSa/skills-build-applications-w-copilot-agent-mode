// spec: specs/smoke-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Smoke Tests', () => {
  test('Product sorting changes product order', async ({ page }) => {
    // 1. Navigate to the Demo Shop homepage
    await page.goto('https://vs-pro-genai-poc-web-app-demo-a6gudfesctexgybj.swedencentral-01.azurewebsites.net/');

    // expect: The Sort dropdown should be visible with 'Default' selected
    const sortSelect = page.getByTestId('sort-select');
    await expect(sortSelect).toBeVisible();
    await expect(sortSelect).toHaveValue('none');

    // 2. Select 'Price: Low to High' from the Sort dropdown
    await sortSelect.selectOption(['Price: Low to High']);

    // expect: The first product should be the cheapest item (Socks $1.50)
    const productGrid = page.getByRole('region', { name: 'Products' });
    const firstProduct = productGrid.locator('article[data-testid^="product-"]').first();
    await expect(firstProduct).toContainText('Socks');
    await expect(firstProduct).toContainText('$1.50');

    // expect: The last product on the page should have a higher price than the first
    const lastProduct = productGrid.locator('article[data-testid^="product-"]').last();
    await expect(lastProduct).toContainText('$5.20');

    // 3. Select 'Price: High to Low' from the Sort dropdown
    await sortSelect.selectOption(['Price: High to Low']);

    // expect: The first product should be the most expensive item (Carry-On $64.50)
    const firstProductDesc = productGrid.locator('article[data-testid^="product-"]').first();
    await expect(firstProductDesc).toContainText('Carry-On');
    await expect(firstProductDesc).toContainText('$64.50');

    // expect: The last product on the page should have a lower price than the first
    const lastProductDesc = productGrid.locator('article[data-testid^="product-"]').last();
    await expect(lastProductDesc).toContainText('$19.49');

    // 4. Select 'Default' from the Sort dropdown
    await sortSelect.selectOption(['Default']);

    // expect: The products should return to their original default order
    const firstProductDefault = productGrid.locator('article[data-testid^="product-"]').first();
    await expect(firstProductDefault).toContainText('Backpack');
  });
});

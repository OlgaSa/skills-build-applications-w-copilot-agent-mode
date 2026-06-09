// spec: specs/smoke-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Smoke Tests', () => {
  test('Homepage loads and displays product catalog', async ({ page }) => {
    // 1. Navigate to the Demo Shop homepage
    await page.goto('https://vs-pro-genai-poc-web-app-demo-a6gudfesctexgybj.swedencentral-01.azurewebsites.net/');

    // expect: The page title should be 'Demo Shop'
    await expect(page).toHaveTitle('Demo Shop');

    // expect: The hero banner should display the heading 'Modern Essentials'
    await expect(page.getByTestId('hero-title')).toBeVisible();

    // expect: The 'Products' section should be visible with a heading 'Products'
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();

    // expect: Five product cards should be displayed on the first page
    const productCards = page.getByRole('region', { name: 'Products' }).locator('img[alt]');
    await expect(productCards).toHaveCount(5);

    // expect: Each product card should show a product name, description, discounted price, original price, and a discount badge
    const firstProduct = page.getByTestId('product-1');
    await expect(firstProduct).toBeVisible();
    await expect(firstProduct).toContainText('Backpack');
    await expect(firstProduct).toContainText('$19.49');
    await expect(firstProduct).toContainText('$29.99');
    await expect(firstProduct).toContainText('35% OFF');

    // expect: Pagination controls should be visible with page buttons 1, 2, 3 and a 'Next' button
    await expect(page.getByRole('button', { name: '1', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Go to page 2' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Go to page 3' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Next page' })).toBeVisible();

    // expect: The product count should display '12'
    await expect(page.getByTestId('product-count')).toHaveText('12');

    // expect: The 'Login' and 'Register' navigation links should be visible in the account navigation bar
    await expect(page.getByTestId('auth-login-link')).toBeVisible();
    await expect(page.getByTestId('auth-register-link')).toBeVisible();
  });
});

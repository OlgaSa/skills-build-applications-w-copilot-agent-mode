// spec: specs/smoke-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Smoke Tests', () => {
  test('Product detail modal opens with correct information and quantity controls', async ({ page }) => {
    // 1. Navigate to the Demo Shop homepage
    await page.goto('https://vs-pro-genai-poc-web-app-demo-a6gudfesctexgybj.swedencentral-01.azurewebsites.net/');

    // expect: The homepage loads with product cards visible
    await expect(page.getByRole('region', { name: 'Products' })).toBeVisible();

    // 2. Click on the Backpack product card (not the 'Add to cart' button)
    await page.getByTestId('product-1').click();

    // expect: A 'Product details' dialog should appear
    const modal = page.getByTestId('product-modal');
    await expect(modal).toBeVisible();

    // expect: The dialog should display the product name 'Backpack'
    await expect(page.getByTestId('product-modal-name')).toHaveText('Backpack');

    // expect: The dialog should show the product description
    await expect(modal).toContainText('Durable backpack for everyday carry');

    // expect: The dialog should show the discounted price '$19.49' and the original price '$29.99'
    await expect(modal).toContainText('$19.49');
    await expect(modal).toContainText('$29.99');

    // expect: The dialog should show a '35% OFF' discount badge
    await expect(modal).toContainText('35% OFF');

    // expect: A quantity selector should be visible with value '1' and '−' / '+' buttons
    await expect(page.getByTestId('product-qty-increase')).toBeVisible();

    // expect: An 'Add to cart' button should be visible in the dialog
    await expect(modal.getByRole('button', { name: 'Add to cart' })).toBeVisible();

    // 3. Click the '+' button to increase quantity to 2
    await page.getByTestId('product-qty-increase').click();

    // expect: The quantity value should update to '2'
    await expect(page.getByTestId('product-qty-display')).toHaveText('2');

    // 4. Click the 'Close product details' button
    await page.getByTestId('product-modal-close').click();

    // expect: The product details dialog should close
    await expect(modal).toBeHidden();

    // expect: The product listing page should be visible again
    await expect(page.getByRole('region', { name: 'Products' })).toBeVisible();
  });
});

// spec: specs/smoke-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Smoke Tests', () => {
  test('Add product to cart from product listing', async ({ page }) => {
    // 1. Navigate to the Demo Shop homepage
    await page.goto('https://vs-pro-genai-poc-web-app-demo-a6gudfesctexgybj.swedencentral-01.azurewebsites.net/');

    // expect: The homepage loads with product cards visible
    await expect(page.getByRole('region', { name: 'Products' })).toBeVisible();

    // 2. Click the 'Add to cart' button on the Backpack product card
    await page.getByTestId('add-1').click();

    // expect: The cart icon button should show a badge with the number '1' indicating one item in the cart
    await expect(page.getByTestId('cart-toggle')).toContainText('1');

    // Close the cart panel to proceed with adding the next item
    await page.getByRole('heading', { name: 'Products' }).click();

    // 3. Click the 'Add to cart' button on the Bike Light product card
    await page.getByTestId('add-2').click();

    // expect: The cart icon badge should update to '2' indicating two items in the cart
    await expect(page.getByTestId('cart-toggle')).toContainText('2');

    // 4. Click the 'Open cart' button
    // Cart opens automatically after adding items, verify its contents

    // expect: The cart should list 'Backpack' and 'Bike Light' as items
    await expect(page.getByTestId('cart-1').getByText('Backpack')).toBeVisible();
    await expect(page.getByTestId('cart-2').getByText('Bike Light')).toBeVisible();

    // expect: The total price should reflect the sum of the discounted prices ($19.49 + $5.00 = $24.49)
    await expect(page.getByTestId('cart-total')).toContainText('$24.49');
  });
});

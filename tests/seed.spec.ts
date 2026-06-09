import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    const response = await page.goto('https://vs-pro-genai-poc-web-app-demo-a6gudfesctexgybj.swedencentral-01.azurewebsites.net/');
    expect(response).not.toBeNull();
  });
});

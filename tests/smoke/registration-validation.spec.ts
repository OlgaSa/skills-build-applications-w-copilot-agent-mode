// spec: specs/smoke-test-plan.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Smoke Tests', () => {
  test('User registration page validates input fields', async ({ page }) => {
    // 1. Navigate to the Demo Shop homepage and click the 'Register' link in the account navigation
    await page.goto('https://vs-pro-genai-poc-web-app-demo-a6gudfesctexgybj.swedencentral-01.azurewebsites.net/');
    await page.getByTestId('auth-register-link').click();

    // expect: The registration page should load with the URL ending in '/register'
    await expect(page).toHaveURL(/\/register$/);

    // expect: The page title should be 'Create Account - Demo Shop'
    await expect(page).toHaveTitle('Create Account - Demo Shop');

    // expect: The heading 'Create account' should be visible
    await expect(page.getByTestId('hero-title')).toBeVisible();

    // expect: Three input fields should be visible: 'Username', 'Email address', and 'Password'
    await expect(page.getByTestId('register-username')).toBeVisible();
    await expect(page.getByTestId('register-email')).toBeVisible();
    await expect(page.getByTestId('register-password')).toBeVisible();

    // expect: A 'Create account' button should be visible
    await expect(page.getByTestId('register-submit')).toBeVisible();

    // expect: A password hint should display: 'Must be at least 6 characters, contain a letter and a digit.'
    await expect(page.getByText('Must be at least 6 characters, contain a letter and a digit.')).toBeVisible();

    // 2. Click the 'Create account' button without filling in any fields
    await page.getByTestId('register-submit').click();

    // expect: Validation errors should appear indicating that required fields must be filled
    await expect(page.getByTestId('register-error')).toContainText('Please fill in all fields.');

    // 3. Fill in Username with 'testuser', Email with 'testuser@example.com', and Password with 'abc' (too short, missing digit), then click 'Create account'
    await page.getByTestId('register-username').fill('testuser');
    await page.getByTestId('register-email').fill('testuser@example.com');
    await page.getByTestId('register-password').fill('abc');
    await page.getByTestId('register-submit').click();

    // expect: A validation error should appear for the password field indicating the password does not meet the requirements
    await expect(page.getByTestId('register-error')).toContainText('Password must be at least 6 characters long');

    // 4. Click the 'Sign in' link at the bottom of the form
    await page.getByTestId('login-link').click();

    // expect: The page should navigate to the login page at '/login'
    await expect(page).toHaveURL(/\/login$/);

    // expect: The login form should be visible with 'Email address' and 'Password' fields
    await expect(page.getByTestId('login-email')).toBeVisible();
    await expect(page.getByTestId('login-password')).toBeVisible();
  });
});

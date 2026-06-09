# Demo Shop Smoke Test Plan

## Application Overview

Demo Shop is an e-commerce web application featuring a product catalog with paginated listings, discount badges, sorting options, a shopping cart, product detail modals with quantity controls, and user authentication (login/register). The site displays 5 products per page across 3 pages (12 products total).

## Test Scenarios

### 1. Smoke Tests

**Seed:** `tests/seed.spec.ts`

#### 1.1. Homepage loads and displays product catalog

**File:** `tests/smoke/homepage-loads.spec.ts`

**Steps:**
  1. Navigate to the Demo Shop homepage
    - expect: The page title should be 'Demo Shop'
    - expect: The hero banner should display the heading 'Modern Essentials'
    - expect: The 'Products' section should be visible with a heading 'Products'
    - expect: Five product cards should be displayed on the first page
    - expect: Each product card should show a product name, description, discounted price, original price, and a discount badge
    - expect: Pagination controls should be visible with page buttons 1, 2, 3 and a 'Next' button
    - expect: The product count should display '12'
    - expect: The 'Login' and 'Register' navigation links should be visible in the account navigation bar

#### 1.2. Add product to cart from product listing

**File:** `tests/smoke/add-to-cart.spec.ts`

**Steps:**
  1. Navigate to the Demo Shop homepage
    - expect: The homepage loads with product cards visible
  2. Click the 'Add to cart' button on the Backpack product card
    - expect: The cart icon button should show a badge with the number '1' indicating one item in the cart
  3. Click the 'Add to cart' button on the Bike Light product card
    - expect: The cart icon badge should update to '2' indicating two items in the cart
  4. Click the 'Open cart' button
    - expect: The cart panel or dialog should open
    - expect: The cart should list 'Backpack' and 'Bike Light' as items
    - expect: The total price should reflect the sum of the discounted prices ($19.49 + $5.00 = $24.49)

#### 1.3. Product detail modal opens with correct information and quantity controls

**File:** `tests/smoke/product-detail-modal.spec.ts`

**Steps:**
  1. Navigate to the Demo Shop homepage
    - expect: The homepage loads with product cards visible
  2. Click on the Backpack product card (not the 'Add to cart' button)
    - expect: A 'Product details' dialog should appear
    - expect: The dialog should display the product name 'Backpack'
    - expect: The dialog should show the product description
    - expect: The dialog should show the discounted price '$19.49' and the original price '$29.99'
    - expect: The dialog should show a '35% OFF' discount badge
    - expect: A quantity selector should be visible with value '1' and '−' / '+' buttons
    - expect: An 'Add to cart' button should be visible in the dialog
  3. Click the '+' button to increase quantity to 2
    - expect: The quantity value should update to '2'
  4. Click the 'Close product details' button
    - expect: The product details dialog should close
    - expect: The product listing page should be visible again

#### 1.4. Product sorting changes product order

**File:** `tests/smoke/product-sorting.spec.ts`

**Steps:**
  1. Navigate to the Demo Shop homepage
    - expect: The Sort dropdown should be visible with 'Default' selected
  2. Select 'Price: Low to High' from the Sort dropdown
    - expect: The products should be reordered by price ascending
    - expect: The first product should be the cheapest item
    - expect: The last product on the page should have a higher price than the first
  3. Select 'Price: High to Low' from the Sort dropdown
    - expect: The products should be reordered by price descending
    - expect: The first product should be the most expensive item
    - expect: The last product on the page should have a lower price than the first
  4. Select 'Default' from the Sort dropdown
    - expect: The products should return to their original default order

#### 1.5. User registration page validates input fields

**File:** `tests/smoke/registration-validation.spec.ts`

**Steps:**
  1. Navigate to the Demo Shop homepage and click the 'Register' link in the account navigation
    - expect: The registration page should load with the URL ending in '/register'
    - expect: The page title should be 'Create Account - Demo Shop'
    - expect: The heading 'Create account' should be visible
    - expect: Three input fields should be visible: 'Username', 'Email address', and 'Password'
    - expect: A 'Create account' button should be visible
    - expect: A password hint should display: 'Must be at least 6 characters, contain a letter and a digit.'
  2. Click the 'Create account' button without filling in any fields
    - expect: Validation errors should appear indicating that required fields must be filled
  3. Fill in Username with 'testuser', Email with 'testuser@example.com', and Password with 'abc' (too short, missing digit), then click 'Create account'
    - expect: A validation error should appear for the password field indicating the password does not meet the requirements (min 6 chars, at least 1 letter & 1 digit)
  4. Click the 'Sign in' link at the bottom of the form
    - expect: The page should navigate to the login page at '/login'
    - expect: The login form should be visible with 'Email address' and 'Password' fields

# Sauce Labs Demo Application - Comprehensive Test Plan

## Application Overview

The Sauce Labs demo application is a mock e-commerce website designed for testing and demonstration purposes. It simulates a real-world online store, allowing users to log in, browse products, add items to a shopping cart, and complete a purchase.

The application features:

- **User Authentication**: Login functionality with different user types (standard, locked out, problem, etc.).
- **Product Catalog**: A list of products that can be viewed and added to the cart.
- **Shopping Cart**: A cart to hold selected items before checkout.
- **Checkout Process**: A multi-step process to purchase the items in the cart.
- **Logout**: The ability to log out of the application.

## Test Scenarios

### 1. Login Functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1 Successful Login with Standard User
**Steps:**
1.  Navigate to the login page at `https://www.saucedemo.com/`.
2.  Enter the username `standard_user` in the "Username" input field.
3.  Enter the password `secret_sauce` in the "Password" input field.
4.  Click the "Login" button.

**Expected Results:**
- The user is redirected to the products page (`/inventory.html`).
- The URL of the page is `https://www.saucedemo.com/inventory.html`.
- The shopping cart icon is visible in the top-right corner.
- The title of the page is "Products".

#### 1.2 Unsuccessful Login with Invalid Username
**Steps:**
1.  Navigate to the login page.
2.  Enter an invalid username (e.g., `invalid_user`) in the "Username" input field.
3.  Enter the password `secret_sauce` in the "Password" input field.
4.  Click the "Login" button.

**Expected Results:**
- An error message is displayed: "Epic sadface: Username and password do not match any user in this service".
- The user remains on the login page.
- The input fields for username and password are not cleared.

#### 1.3 Unsuccessful Login with Invalid Password
**Steps:**
1.  Navigate to the login page.
2.  Enter the username `standard_user` in the "Username" input field.
3.  Enter an invalid password (e.g., `invalid_password`) in the "Password" input field.
4.  Click the "Login" button.

**Expected Results:**
- An error message is displayed: "Epic sadface: Username and password do not match any user in this service".
- The user remains on the login page.
- The input fields for username and password are not cleared.

#### 1.4 Unsuccessful Login with Locked Out User
**Steps:**
1.  Navigate to the login page.
2.  Enter the username `locked_out_user` in the "Username" input field.
3.  Enter the password `secret_sauce` in the "Password" input field.
4.  Click the "Login" button.

**Expected Results:**
- An error message is displayed: "Epic sadface: Sorry, this user has been locked out.".
- The user remains on the login page.
- The input fields for username and password are not cleared.

### 2. Product Listing and Sorting

#### 2.1 Verify All Products are Displayed
**Steps:**
1.  Log in with the `standard_user`.
2.  Verify that the page displays a list of products.

**Expected Results:**
- The page should display 6 products.
- Each product should have a name, image, description, price, and an "Add to cart" button.

#### 2.2 Sort Products by Name (Z to A)
**Steps:**
1.  Log in with the `standard_user`.
2.  Click on the sort dropdown and select "Name (Z to A)".

**Expected Results:**
- The products are sorted in descending order by name.
- The first product is "Test.allTheThings() T-Shirt (Red)".
- The last product is "Sauce Labs Backpack".

#### 2.3 Sort Products by Price (low to high)
**Steps:**
1.  Log in with the `standard_user`.
2.  Click on the sort dropdown and select "Price (low to high)".

**Expected Results:**
- The products are sorted in ascending order by price.
- The first product is "Sauce Labs Onesie" with a price of $7.99.
- The last product is "Sauce Labs Fleece Jacket" with a price of $49.99.

#### 2.4 Sort Products by Price (high to low)
**Steps:**
1.  Log in with the `standard_user`.
2.  Click on the sort dropdown and select "Price (high to low)".

**Expected Results:**
- The products are sorted in descending order by price.
- The first product is "Sauce Labs Fleece Jacket" with a price of $49.99.
- The last product is "Sauce Labs Onesie" with a price of $7.99.

### 3. Shopping Cart

#### 3.1 Add a Single Product to the Cart
**Steps:**
1.  Log in with the `standard_user`.
2.  Click the "Add to cart" button for the "Sauce Labs Backpack".

**Expected Results:**
- The "Add to cart" button for the "Sauce Labs Backpack" changes to a "Remove" button.
- The shopping cart icon in the top-right corner displays a "1".

#### 3.2 Add Multiple Products to the Cart
**Steps:**
1.  Log in with the `standard_user`.
2.  Click the "Add to cart" button for the "Sauce Labs Backpack".
3.  Click the "Add to cart" button for the "Sauce Labs Bike Light".

**Expected Results:**
- The shopping cart icon in the top-right corner displays a "2".

#### 3.3 Remove a Product from the Cart from the Product Listing Page
**Steps:**
1.  Log in with the `standard_user`.
2.  Click the "Add to cart" button for the "Sauce Labs Backpack".
3.  Click the "Remove" button for the "Sauce Labs Backpack".

**Expected Results:**
- The "Remove" button for the "Sauce Labs Backpack" changes back to an "Add to cart" button.
- The shopping cart icon no longer displays a number.

#### 3.4 Navigate to the Shopping Cart Page
**Steps:**
1.  Log in with the `standard_user`.
2.  Click the "Add to cart" button for the "Sauce Labs Backpack".
3.  Click on the shopping cart icon.

**Expected Results:**
- The user is redirected to the shopping cart page (`/cart.html`).
- The URL of the page is `https://www.saucedemo.com/cart.html`.
- The "Sauce Labs Backpack" is listed in the cart with a quantity of 1.

#### 3.5 Remove a Product from the Cart from the Shopping Cart Page
**Steps:**
1.  Log in with the `standard_user`.
2.  Click the "Add to cart" button for the "Sauce Labs Backpack".
3.  Click on the shopping cart icon.
4.  Click the "Remove" button for the "Sauce Labs Backpack" in the cart.

**Expected Results:**
- The "Sauce Labs Backpack" is removed from the cart.
- The cart becomes empty.

### 4. Checkout Process

#### 4.1 Successfully Complete the Checkout Process
**Steps:**
1.  Log in with the `standard_user`.
2.  Add a product to the cart.
3.  Navigate to the shopping cart.
4.  Click the "Checkout" button.
5.  Enter "John" in the "First Name" field.
6.  Enter "Doe" in the "Last Name" field.
7.  Enter "12345" in the "Zip/Postal Code" field.
8.  Click the "Continue" button.
9.  Click the "Finish" button.

**Expected Results:**
- The user is redirected to the checkout complete page (`/checkout-complete.html`).
- The URL of the page is `https://www.saucedemo.com/checkout-complete.html`.
- A "Thank you for your order!" message is displayed.

#### 4.2 Attempt to Checkout with an Empty Cart
**Steps:**
1.  Log in with the `standard_user`.
2.  Navigate to the shopping cart.
3.  Click the "Checkout" button.

**Expected Results:**
- The user should not be able to proceed to the checkout information page.
- The user should remain on the shopping cart page.
- An error message may be displayed indicating the cart is empty.

#### 4.3 Attempt to Checkout without Filling in Required Information
**Steps:**
1.  Log in with the `standard_user`.
2.  Add a product to the cart.
3.  Navigate to the shopping cart.
4.  Click the "Checkout" button.
5.  Click the "Continue" button without filling in any information.

**Expected Results:**
- An error message is displayed: "Error: First Name is required".
- The user remains on the checkout information page.

### 5. Logout

#### 5.1 Successfully Log Out
**Steps:**
1.  Log in with the `standard_user`.
2.  Click the "Open Menu" button in the top-left corner.
3.  Click the "Logout" link in the menu.

**Expected Results:**
- The user is redirected to the login page.
- The URL of the page is `https://www.saucedemo.com/`.
- The user is no longer logged in.
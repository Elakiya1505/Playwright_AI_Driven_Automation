# CloudBerry Store Test Plan

## Application Overview

Exploratory test plan for CloudBerry Store (OpenCart storefront), based on live browser inspection of the home page, Desktops category, MacBook product detail, cart, and account login pages.

## Test Scenarios

### 1. Storefront Smoke and Navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. home-page-load-and-primary-navigation

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Navigate to https://cloudberrystore.services/
    - expect: The page title is "Your store of fun".
    - expect: Header, logo, search, currency, account, wish list, shopping cart, checkout, category navigation, featured products, brand carousel, and footer are visible.
    - expect: All primary navigation links navigate to the expected OpenCart route.
  2. Verify the header links for phone, account, wish list, shopping cart, and checkout.
    - expect: Phone link opens the contact page.
    - expect: Each account/cart/checkout link reaches the matching route.
    - expect: No blank or server-error page is displayed.
  3. Verify the footer information and customer-service links.
    - expect: Terms & Conditions, Delivery Information, About Us, Privacy Policy, Contact Us, Returns, and Site Map open valid pages.
    - expect: Brands, Affiliate, Specials, account, order, wish list, and newsletter links resolve.

#### 1.2. category-navigation-and-subcategory

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Expand the Desktops category from the home page.
    - expect: The PC and Mac subcategories and "Show All Desktops" are displayed.
  2. Click "Show All Desktops".
    - expect: URL contains route=product/category and path=20.
    - expect: The page title is Desktops.
    - expect: PC (0) and Mac (1) refine links are available.
    - expect: A product grid is displayed.
  3. Verify grid/list controls, sort options, and show options.
    - expect: Grid and list controls are available.
    - expect: Sort By offers Default, Name, Price, Rating, and Model directions.
    - expect: Show offers 10, 25, 50, 75, and 100.
    - expect: Changing controls updates product order/page size without errors.
  4. Switch to page 2 and change sorting.
    - expect: Page 2 loads the next set of products.
    - expect: Sorted results are ordered according to the selected option.
    - expect: Pagination remains consistent.

#### 1.3. category-empty-subcategory

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Open the Desktops category and select PC (0).
    - expect: The empty category is shown with a clear no-products message or a valid empty-state page.
    - expect: No broken product cards or stale results appear.
    - expect: The category remains navigable back to parent or home.

#### 1.4. search-results-and-empty-search

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Enter "MacBook" in the header Search field and submit.
    - expect: Search results include matching products, including MacBook and/or relevant matches.
    - expect: Each result links to a valid product page.
  2. Search for a unique nonexistent term.
    - expect: A clear no-results message is shown.
    - expect: No stale prior results remain.
    - expect: The search field retains the submitted term.
  3. Submit an empty search.
    - expect: The app shows validation or valid empty-search behavior without crashing.
    - expect: No unhandled exception or blank page occurs.

### 2. Product Detail and Wishlist

**Seed:** `tests/seed.spec.ts`

#### 2.1. macbook-product-detail

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Open MacBook from the Desktops listing.
    - expect: URL contains product_id=43.
    - expect: Page title and H1 are MacBook.
    - expect: Brand is Apple, model is Product 16, reward points are 600, and availability is In Stock.
    - expect: Price is $602.00 and ex-tax price is $500.00.
    - expect: Main image, thumbnails, quantity field, wishlist, compare, tabs, and Add to Cart are displayed.
  2. Switch between Description, Specification, and Reviews (0).
    - expect: Description shows MacBook content.
    - expect: Specification tab renders valid specification content.
    - expect: Reviews tab opens and exposes the zero-review state or review form.
  3. Open one thumbnail and the main image.
    - expect: The selected gallery image changes or opens a valid larger image.
    - expect: The modal/gallery closes cleanly and focus returns appropriately.

#### 2.2. product-required-options-and-quantity-validation

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. On a product with required options, submit Add to Cart without selecting options.
    - expect: Required-option validation is shown and the item is not added.
  2. Set quantity to 0, a negative value, text, or an excessive number.
    - expect: Invalid quantity is rejected or the product stock limit is enforced.
    - expect: No negative totals or invalid cart state is created.
  3. Set a valid quantity and add to cart.
    - expect: Success notification identifies the product.
    - expect: Header cart count and total update.
    - expect: The success notification provides a working shopping cart link.

#### 2.3. wishlist-and-compare-actions

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. While logged out, add MacBook to the Wish List.
    - expect: The app redirects to login or displays the expected authorization message.
    - expect: No unauthorized wish list mutation occurs.
  2. Add MacBook to Product Compare.
    - expect: Compare count increments and success/status feedback is shown.
    - expect: Product Compare link opens the comparison page with the selected product.
  3. Compare multiple products and then remove a product.
    - expect: Comparison values remain aligned.
    - expect: Removing or clearing a product updates the page and count correctly.

### 3. Cart and Checkout

**Seed:** `tests/seed.spec.ts`

#### 3.1. cart-add-update-remove-and-totals

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Set MacBook quantity to 2 and click Add to Cart.
    - expect: Success notification appears.
    - expect: Header shows 2 item(s) and $1,204.00.
    - expect: Cart product row has quantity 2 and total $1,202.00.
  2. Open Shopping Cart.
    - expect: Breadcrumb and H1 show Shopping Cart.
    - expect: Row Model is Product 16 and Reward Points are 1200.
    - expect: Sub-Total is $1,000.00, Eco Tax is $4.00, VAT is $200.00, and Total is $1,204.00.
    - expect: Update, remove, Continue Shopping, and Checkout controls are visible.
  3. Update the quantity to 1.
    - expect: Line total becomes $602.00, Sub-Total $500.00, Eco Tax $2.00, VAT $100.00, and Total $602.00.
    - expect: Header cart count and amount update.
  4. Set quantity to 0 or remove the row.
    - expect: The product is removed and cart state is recalculated.
    - expect: Cart accurately reflects zero items or empty-cart content.
    - expect: Checkout cannot proceed with an invalid/empty cart.
  5. Use Continue Shopping.
    - expect: The storefront home/category page loads and cart state is preserved.

#### 3.2. cart-coupon-reward-and-shipping-estimate

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Open Use Coupon Code with an invalid coupon.
    - expect: The app shows a clear invalid-coupon message.
    - expect: Cart totals remain unchanged.
  2. Open reward points or shipping-estimate controls.
    - expect: Inputs and validation appear for guest or account state as applicable.
    - expect: Valid or invalid country/postcode combinations behave consistently.
    - expect: Estimated totals do not create an order or permanently alter cart totals unless applied.

#### 3.3. guest-checkout-happy-path

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. With a cart populated, click Checkout.
    - expect: Checkout page opens and does not submit an order prematurely.
    - expect: Guest or login/account options are presented appropriately.
  2. Complete guest billing and, if enabled, delivery details.
    - expect: Required fields, formats, and privacy/terms validation are enforced.
    - expect: Valid details pass to the confirmation stage.
    - expect: Calculated totals remain consistent with cart totals.
  3. Select a shipping and payment method and confirm.
    - expect: No real payment or destructive order is submitted unless the test environment permits it.
    - expect: Order confirmation shows a valid order ID for a successfully completed test order.
    - expect: Cart empties after confirmation.

#### 3.4. checkout-validation-and-back-navigation

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Submit checkout with required fields empty.
    - expect: Inline or alert validation identifies each missing field.
    - expect: No order is created.
  2. Enter malformed email/postcode/phone values.
    - expect: Field validation rejects invalid formats.
    - expect: Valid values enable progression.
  3. Navigate back through checkout/browser history.
    - expect: Previously entered valid values are not lost unexpectedly.
    - expect: Cart and totals remain consistent.
    - expect: No duplicate order is created.

### 4. Account and Supporting Services

**Seed:** `tests/seed.spec.ts`

#### 4.1. login-validation-and-forgotten-password

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Navigate to My Account while logged out.
    - expect: Account Login page loads.
    - expect: New Customer Continue and Returning Customer login sections are visible.
  2. Submit login with blank or malformed credentials.
    - expect: Required-field or warning validation is shown.
    - expect: The page stays on login and no account session is created.
  3. Submit known invalid credentials.
    - expect: The app shows an authentication warning without exposing sensitive details.
    - expect: Repeated attempts remain handled gracefully.
  4. Open Forgotten Password.
    - expect: Forgotten Password form loads.
    - expect: Blank and unknown email submissions are validated.
    - expect: Valid test account flow follows the environment's reset behavior.

#### 4.2. registration-validation

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Open New Customer Continue and submit the registration form blank.
    - expect: Required first name, last name, email, telephone, password, privacy policy, and other configured fields are validated.
  2. Submit malformed email and mismatched passwords.
    - expect: Email and password-confirmation errors are shown.
    - expect: Account is not created.
  3. Register a unique test account with valid data.
    - expect: Account is created and account dashboard loads.
    - expect: Welcome/account navigation is available.
    - expect: Test cleanup removes or deactivates the account if needed.

#### 4.3. authenticated-account-pages

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. With a test account, open account navigation links.
    - expect: Account, Payment Methods, Address Book, Wish List, Order History, Downloads, Subscriptions, Reward Points, Returns, Transactions, and Newsletter resolve to appropriate pages.
    - expect: Protected links are not exposed or usable by logged-out users.
  2. Update account details, password, address, and newsletter preference.
    - expect: Valid updates save and persist after reload.
    - expect: Invalid updates show field validation.
    - expect: Logout removes account access and protected routes redirect to login.

#### 4.4. contact-form-validation

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Open Contact Us and submit blank data.
    - expect: Name, email, and enquiry validation is displayed.
    - expect: No message is sent.
  2. Submit valid test information.
    - expect: Success confirmation is shown.
    - expect: No real customer data or sensitive information is sent.

### 5. Cross-Browser Responsive and Resilience

**Seed:** `tests/seed.spec.ts`

#### 5.1. responsive-home-category-product-cart

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Repeat home, category, product, and cart checks at desktop, tablet, and mobile viewport sizes.
    - expect: No horizontal overflow or clipped controls.
    - expect: Navigation collapses appropriately.
    - expect: Search, cart, category links, gallery, quantity, and checkout controls remain usable.
    - expect: Footer and product cards reflow without overlap.

#### 5.2. currency-and-session-consistency

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Open the currency dropdown and select an available currency.
    - expect: Supported currency selector works.
    - expect: Displayed prices and cart totals update consistently.
    - expect: Currency choice persists through navigation and reload when intended.
  2. Clear cookies/local storage and reload.
    - expect: Anonymous cart/session behavior follows store rules.
    - expect: No stale account or cart state appears for a new anonymous session.

#### 5.3. console-network-and-image-resilience

**File:** `tests/cloudberry-store.spec.ts`

**Steps:**
  1. Capture console and network output across home, category, product, cart, and login pages.
    - expect: No uncaught page exceptions or new critical console errors.
    - expect: All primary resources and API requests return valid responses.
    - expect: Broken images return no 404 or at least have valid fallback behavior.
  2. Exercise back/forward navigation and reload on key routes.
    - expect: Routes remain valid and state is not duplicated.
    - expect: Cart, account, and form state follow documented session behavior.

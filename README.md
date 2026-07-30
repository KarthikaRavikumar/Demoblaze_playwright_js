Demoblaze Playwright Automation

End-to-end UI test automation suite for Demoblaze, a demo e-commerce site. Built with Playwright (JavaScript) following the Page Object Model, covering authentication, product browsing, cart, and checkout flows.

Tech Stack
Framework: Playwright Test (@playwright/test)
Language: JavaScript (ES Modules)
Design Pattern: Page Object Model (POM)
CI/CD: GitHub Actions
Reporting: Playwright HTML Reporter
Project Structure
Demoblaze_playwright_js/
├── .github/
│   └── workflows/
│       └── playwright.yml     # CI pipeline: runs tests on push/PR to main/master
├── fixtures/
│   └── fixtures.js            # Custom Playwright fixtures (navigate, random data generators)
├── pages/
│   ├── Homepage.js             # Homepage locators & actions (nav, categories, logout)
│   ├── LoginPage.js            # Login locators & actions
│   ├── SignUpPage.js           # Sign-up locators & actions (extends HomePage)
│   ├── ProductPage.js          # Product detail page locators & actions
│   ├── CartPage.js             # Cart page locators & actions
│   └── OrderModelPage.js       # Order/checkout modal locators & actions
├── utils/
│   └── addProductToCart.js     # Shared helper for adding a product to cart with dialog handling
├── tests/
│   ├── login.spec.js           # Login flows (valid/invalid credentials, logout)
│   ├── signup.spec.js          # Registration flows (new user, duplicate user)
│   ├── home.spec.js            # Homepage/category browsing and auth-related smoke checks
│   ├── products.spec.js        # Product detail page checks (visibility, image size, pricing)
│   ├── cart.spec.js            # Cart flows (add/remove items, item count, total price validation)
│   └── Order.spec.js           # Checkout flow (place order, order modal visibility)
├── playwright.config.js        # Playwright configuration (browsers, reporter, retries, tracing)
└── package.json
Prerequisites
Node.js LTS (v18+)
npm
Setup
bash
# Install dependencies
npm ci

# Install Playwright browsers
npx playwright install --with-deps
Running the Tests
bash
# Run the full suite (all browsers configured in playwright.config.js)
npx playwright test

# Run a single spec file
npx playwright test tests/login.spec.js

# Run in headed mode (visible browser)
npx playwright test --headed

# Run against a single browser project
npx playwright test --project=chromium

# Open the HTML report after a run
npx playwright show-report
Test Coverage
Spec file	Scenarios
login.spec.js	Valid login, invalid login (alert message), logout
signup.spec.js	New user registration, duplicate user registration
home.spec.js	Post-login welcome message, category browsing (laptops, phones, pagination)
products.spec.js	Product detail visibility, product image dimensions, price consistency
cart.spec.js	Add single/multiple items, remove item, cart total price validation
Order.spec.js	Place order flow and checkout modal visibility
Design Notes
Page Object Model: Each page/component under test has a corresponding class in pages/, exposing locators and reusable actions. Test specs call into these page objects rather than interacting with locators directly.
Fixtures: fixtures/fixtures.js extends Playwright's base test with reusable helpers — a navigate wrapper with an explicit timeout, and random data generators (randomEmail, randomString, randomNumber, getrandomMonth, getRandomYear) used for sign-up and checkout tests to avoid hardcoded/colliding test data.
Dialog handling: Demoblaze relies on native browser alert/confirm dialogs for actions like add-to-cart, sign-up, and cart item deletion. Page objects register dialog listeners immediately before triggering the action to avoid race conditions.
Cross-browser: playwright.config.js runs the suite against Chromium, Firefox, and WebKit by default.
Continuous Integration

Tests run automatically via GitHub Actions (.github/workflows/playwright.yml) on every push and pull request to main/master. The workflow installs dependencies and browsers, runs the full suite, and uploads the Playwright HTML report as a build artifact (retained for 30 days).

Notes
Tests run against the live public demo site (https://demoblaze.com), so results can occasionally be affected by the site's own data/state rather than the test code itself.
slowMo is enabled in playwright.config.js for local debugging visibility; consider removing/reducing it for faster CI runs.

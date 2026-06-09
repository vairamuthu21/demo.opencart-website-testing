<<<<<<< HEAD
# E-Commerce Website Testing Using Playwright
### Student Project | JavaScript | demo.opencart.com

---

## About This Project

This is a basic automated testing project for an e-commerce website (demo.opencart.com).
It tests four main features: Search, Add to Cart, Checkout, and Payment.

Tool used: **Playwright** (by Microsoft)
Language: **JavaScript**
Website: **https://demo.opencart.com**

---

## Project Structure

```
opencart-testing/
│
├── tests/
│   ├── search.spec.js       --> Product search test cases (TC01 - TC05)
│   ├── cart.spec.js         --> Add to cart test cases   (TC06 - TC10)
│   ├── checkout.spec.js     --> Checkout test cases      (TC11 - TC15)
│   └── payment.spec.js      --> Payment test cases       (TC16 - TC20)
│
├── playwright.config.js     --> Playwright settings
├── package.json             --> Project dependencies
└── README.md                --> This file
```

---

## Test Cases

| TC No | Description                          | File              |
|-------|--------------------------------------|-------------------|
| TC01  | Search for MacBook                   | search.spec.js    |
| TC02  | Search for invalid product           | search.spec.js    |
| TC03  | Search using partial keyword         | search.spec.js    |
| TC04  | Search result shows name and price   | search.spec.js    |
| TC05  | Search is case insensitive           | search.spec.js    |
| TC06  | Add MacBook to cart                  | cart.spec.js      |
| TC07  | Cart count increases after add       | cart.spec.js      |
| TC08  | Add product with quantity 2          | cart.spec.js      |
| TC09  | Cart page shows added product        | cart.spec.js      |
| TC10  | Remove product from cart             | cart.spec.js      |
| TC11  | Proceed to checkout from cart        | checkout.spec.js  |
| TC12  | Guest checkout option visible        | checkout.spec.js  |
| TC13  | Fill billing details successfully    | checkout.spec.js  |
| TC14  | Billing form validates required field| checkout.spec.js  |
| TC15  | Cannot checkout with empty cart      | checkout.spec.js  |
| TC16  | Payment method options are shown     | payment.spec.js   |
| TC17  | Select payment method                | payment.spec.js   |
| TC18  | Confirm order button is visible      | payment.spec.js   |
| TC19  | Place order successfully             | payment.spec.js   |
| TC20  | Success page shows Continue button   | payment.spec.js   |

---

## How to Run

### Step 1 - Install Node.js
Download from https://nodejs.org (version 18 or above)

### Step 2 - Install dependencies
```
npm install
npx playwright install
```

### Step 3 - Run all tests
```
npm test
```

### Step 4 - Run with browser visible
```
npm run test:headed
```

### Step 5 - View test report
```
npm run report
```

---

## Notes

- Tests run on demo.opencart.com (public demo site)
- Guest checkout is used (no account needed)
- Tests run one by one (not parallel) to avoid cart conflicts
- If a test fails, a screenshot is saved automatically

# demo.opencart-website-testing
Automated end-to-end testing for an e-commerce website using Playwright — covers search, cart, checkout, and payment flows.
 2f74f3a3578faba8f8adb2db84ad4ac8cf50d957

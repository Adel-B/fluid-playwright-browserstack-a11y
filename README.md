# Fluid Website — Playwright + BrowserStack Accessibility Testing

Playwright end-to-end tests for [fluid.co.uk](https://www.fluid.co.uk) integrated with **BrowserStack SDK** and **Accessibility (a11y) Automated Testing**.

This project demonstrates how functional Playwright tests can double as accessibility audits by simply enabling the `accessibility: true` flag in `browserstack.yml` — **no code changes required**.

---

## Pages Under Test

| Page | URL |
|------|-----|
| Homepage | https://www.fluid.co.uk/ |
| Balance Transfers | https://www.fluid.co.uk/balance-transfers |
| FAQ | https://www.fluid.co.uk/frequently-asked-questions |
| Contact Us | https://www.fluid.co.uk/contact-us |

---

## Prerequisites

- **Node.js** v16.20.1 or later
- A **BrowserStack** account ([sign up for free](https://www.browserstack.com/users/sign_up))

---

## Quick Start

### 1. Install dependencies

```bash
npm install
npx playwright install chromium
```

### 2. Set BrowserStack credentials

```bash
export BROWSERSTACK_USERNAME="YOUR_USERNAME"
export BROWSERSTACK_ACCESS_KEY="YOUR_ACCESS_KEY"
```

Then update `browserstack.yml` with the same values for `userName` and `accessKey`.

### 3. Run tests locally (optional)

```bash
npm run test:local
```

### 4. Run tests on BrowserStack

```bash
npm run test:browserstack
```

---

## Enabling Accessibility Testing

Accessibility testing is **already enabled** in this repo. The only configuration needed is in `browserstack.yml`:

```yaml
accessibility: true
accessibilityOptions:
  wcagVersion: "wcag21aa"
  bestPractice: true
  needsReview: true
```

That's it. Every test run on BrowserStack will automatically scan each page for WCAG 2.1 AA accessibility violations alongside the functional assertions.

View results on the [BrowserStack Accessibility Dashboard](https://accessibility.browserstack.com/automated-tests).


---

## Project Structure

```
.
├── browserstack.yml          # BrowserStack SDK + a11y config
├── playwright.config.ts      # Playwright configuration
├── package.json
├── tests/
│   └── fluid-website.spec.ts # Functional tests for all 4 pages
└── README.md
```

---

## What the Tests Cover

1. **Homepage** — verifies navigation, hero content, CTA, and footer visibility after full-page scroll.
2. **Balance Transfers** — validates all key marketing sections (0% offer, steps, FAQs, digital wallet).
3. **FAQ** — checks that every main FAQ section heading is present and scrollable.
4. **Contact Us** — asserts telephone, postal, and online contact methods are displayed.
5. **Navigation** — confirms links between all pages work correctly from the nav bar.

Each test also:
- Sets cookie-consent cookies  **before** navigating, so the cookie banner is dismissed.
- Scrolls the full page to ensure all lazy-loaded content is revealed.

---

## References

- [BrowserStack Playwright Integration](https://www.browserstack.com/docs/automate/playwright/getting-started/nodejs)
- [BrowserStack Accessibility Automated Tests — Playwright](https://www.browserstack.com/docs/accessibility/automated-tests/get-started/playwright)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)

import { test, expect, Page } from "@playwright/test";

const BASE_URL = "https://www.fluid.co.uk";

const COOKIE_CONSENT = [
  { name: "cookieConsentSet", value: "1", domain: ".fluid.co.uk", path: "/" },
  {
    name: "analyticsCookieConsent",
    value: "1",
    domain: ".fluid.co.uk",
    path: "/",
  },
  {
    name: "marketingCookieConsent",
    value: "1",
    domain: ".fluid.co.uk",
    path: "/",
  },
];

/** Scrolls the page from top to bottom in incremental steps to reveal lazy-loaded content. */
async function scrollToBottom(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const delay = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));
    const scrollHeight = document.body.scrollHeight;
    const step = Math.floor(window.innerHeight * 0.8);
    let currentPosition = 0;

    while (currentPosition < scrollHeight) {
      currentPosition += step;
      window.scrollTo({ top: currentPosition, behavior: "smooth" });
      await delay(400);
    }

    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    await delay(500);
  });
}

test.describe("Fluid Credit Card Website", () => {
  test.beforeEach(async ({ page }) => {
    await page.context().addCookies(COOKIE_CONSENT);
  });

  test("Homepage — key content is visible and page scrolls fully", async ({
    page,
  }) => {
    await page.goto(BASE_URL);

    const fluidLogo = page.getByRole("link", { name: /fluid/i }).first();
    await expect(fluidLogo).toBeVisible();

    await expect(
      page.getByRole("link", { name: /balance transfer/i }).first()
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: /help & faqs/i }).first()
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: /contact us/i }).first()
    ).toBeVisible();

    await expect(page.getByText(/representative/i).first()).toBeVisible();

    await expect(
      page.getByRole("link", { name: /check eligibility/i }).first()
    ).toBeVisible();

    await scrollToBottom(page);

    const footer = page.getByText(/NewDay Ltd/i).first();
    await expect(footer).toBeVisible();
  });

  test("Balance Transfers — page loads and all key sections are visible", async ({
    page,
  }) => {
    await page.goto(`${BASE_URL}/balance-transfers`);

    await expect(
      page.getByRole("heading", {
        name: /fluid balance transfer credit card/i,
      })
    ).toBeVisible();

    await expect(page.getByText(/0% interest on balance/i)).toBeVisible();

    await expect(
      page.getByRole("heading", {
        name: /how does an interest-free balance transfer work/i,
      })
    ).toBeVisible();

    await scrollToBottom(page);

    await expect(
      page.getByRole("heading", {
        name: /simple steps to transfer/i,
      })
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /faqs/i }).first()
    ).toBeVisible();

    await expect(
      page.getByRole("heading", {
        name: /use with your digital wallet/i,
      })
    ).toBeVisible();

    const footer = page.getByText(/NewDay Ltd/i).first();
    await expect(footer).toBeVisible();
  });

  test("FAQ — all main sections and answers are accessible", async ({
    page,
  }) => {
    await page.goto(`${BASE_URL}/frequently-asked-questions`);

    await expect(
      page.getByRole("heading", { name: /frequently asked questions/i })
    ).toBeVisible();

    const sections = [
      /about the fluid card/i,
      /completing a balance transfer/i,
      /applying for a fluid card/i,
      /using your fluid card/i,
      /about contactless/i,
      /fraud protection/i,
      /statements and payments/i,
    ];

    for (const section of sections) {
      const heading = page.getByRole("heading", { name: section }).first();
      await heading.scrollIntoViewIfNeeded();
      await expect(heading).toBeVisible();
    }

    await scrollToBottom(page);

    const footer = page.getByText(/NewDay Ltd/i).first();
    await expect(footer).toBeVisible();
  });

  test("Contact Us — all contact methods are displayed", async ({ page }) => {
    await page.goto(`${BASE_URL}/contact-us`);

    await expect(
      page.getByRole("heading", { name: /contact us/i }).first()
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /by telephone/i })
    ).toBeVisible();

    await expect(page.getByText("0333 414 1090").first()).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /by post/i })
    ).toBeVisible();

    await expect(page.getByText(/PO Box 136/i)).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /online/i })
    ).toBeVisible();

    await scrollToBottom(page);

    await expect(
      page.getByRole("heading", { name: /need to make a complaint/i })
    ).toBeVisible();

    const footer = page.getByText(/NewDay Ltd/i).first();
    await expect(footer).toBeVisible();
  });

  test("Navigation — links between pages work correctly", async ({ page }) => {
    await page.goto(BASE_URL);

    const mainNav = page.getByLabel("Main navigation");

    await mainNav.getByRole("link", { name: /balance transfer/i }).click();
    await expect(page).toHaveURL(/balance-transfers/);

    await mainNav.getByRole("link", { name: /help & faqs/i }).click();
    await expect(page).toHaveURL(/frequently-asked-questions/);

    await mainNav.getByRole("link", { name: /contact us/i }).click();
    await expect(page).toHaveURL(/contact-us/);

    await mainNav.getByRole("link", { name: /home/i }).click();
    await expect(page).toHaveURL(/fluid\.co\.uk\/?$/);
  });
});

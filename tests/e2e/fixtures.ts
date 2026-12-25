import { test as base, expect, type Page } from '@playwright/test';

/** Collects what a visitor's browser would complain about: console errors, exceptions, failed requests. */
function collectProblems(page: Page): string[] {
  const problems: string[] = [];

  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') {
      problems.push(`console: ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => problems.push(`exception: ${error.message}`));
  page.on('response', (response) => {
    if (response.status() >= 400) {
      problems.push(`${response.status()}: ${response.url()}`);
    }
  });

  return problems;
}

export const test = base.extend<{ problems: string[] }>({
  // Only Vercel serves the analytics script.
  page: async ({ page, baseURL }, use) => {
    if (baseURL?.includes('localhost')) {
      await page.route('**/_vercel/insights/**', (route) => route.fulfill({ contentType: 'text/javascript', body: '' }));
    }
    await use(page);
  },
  problems: async ({ page }, use) => {
    await use(collectProblems(page));
  }
});

/** Opens a page as a returning visitor, who does not get the welcome screen. */
export async function openAsReturningVisitor(page: Page, path = '/') {
  await page.addInitScript(() => localStorage.setItem('home-entry-loader-seen-v1', '1'));
  return page.goto(path);
}

export { expect };

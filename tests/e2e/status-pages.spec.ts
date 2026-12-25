import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, openAsReturningVisitor, test } from './fixtures';

/** Opens the 404 page with its one-second timer switched off, so it does not leave by itself. */
async function openWithoutCountdown(page: Page) {
  await page.addInitScript(() => {
    const original = window.setTimeout;
    window.setTimeout = ((handler: TimerHandler, delay?: number, ...rest: unknown[]) =>
      delay === 1000 ? 0 : original(handler, delay, ...rest)) as typeof window.setTimeout;
  });
  await openAsReturningVisitor(page, '/missing');
}

test.describe('404 page', () => {
  test('answers with 404 and stays out of search results', async ({ page }) => {
    const response = await openAsReturningVisitor(page, '/missing');

    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle('Page not found | 3D Printer Slicer API');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  });

  test('counts down and opens the home page', async ({ page, problems }) => {
    await openAsReturningVisitor(page, '/missing');

    await expect(page.getByText('in 3 seconds')).toBeVisible();
    await expect(page.getByText('in 2 seconds')).toBeVisible();
    await expect(page).toHaveURL('/', { timeout: 8000 });
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Production-ready');

    // The browser itself reports the 404 of the page.
    expect(problems.filter((problem) => !problem.includes('404'))).toEqual([]);
  });

  test('has a button to go back at once', async ({ page }) => {
    await openWithoutCountdown(page);

    await page.getByRole('link', { name: 'Go back now' }).click();
    await expect(page).toHaveURL('/');
  });

  test('has no accessibility violations and fits the screen', async ({ page }) => {
    await openWithoutCountdown(page);

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await expect(page.getByText('in 3 seconds')).toBeVisible();
  });
});

test('an error in the page shows the error page, whose button starts again', async ({ page, problems }) => {
  // Breaks the welcome screen's motion check, once.
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('broken')) {
      sessionStorage.setItem('broken', '1');
      window.matchMedia = () => {
        throw new Error('secret internals');
      };
    }
  });
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Something went wrong.' })).toBeVisible();
  await expect(page.getByText('secret internals')).toHaveCount(0);
  // React logs the error for developers.
  expect(problems.filter((problem) => problem.includes('secret internals'))).toHaveLength(1);

  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Production-ready');
});

test('an error in the layout shows the styled global error page', async ({ page }) => {
  // Breaks the start of the analytics component, once.
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('broken')) {
      sessionStorage.setItem('broken', '1');
      Object.defineProperty(window, 'vam', {
        set: () => {
          throw new Error('secret internals');
        }
      });
    }
  });
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Unexpected application failure.' })).toBeVisible();
  await expect(page).toHaveTitle('Unexpected error | 3D Printer Slicer API');
  await expect(page.getByText('secret internals')).toHaveCount(0);
  await expect(page.getByText('Critical Error')).toHaveCSS('background-color', 'rgb(246, 200, 165)');

  await page.getByRole('button', { name: 'Retry' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Production-ready');
});

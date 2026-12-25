import AxeBuilder from '@axe-core/playwright';
import { expect, openAsReturningVisitor, test } from './fixtures';

const welcome = 'Welcome to 3D Printer Slicer API';

test('shows every section without browser errors', async ({ page, problems }) => {
  await openAsReturningVisitor(page);

  await expect(page).toHaveTitle('3D Printer Slicer API | Automated FDM & SLA Slicing');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('region', { name: 'API features' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Supported slicing engines' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'PrusaSlicer v2.8.1' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'OrcaSlicer v2.3.1' })).toBeVisible();

  for (const image of await page.getByRole('img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
  }

  await page.waitForLoadState('networkidle');
  expect(problems).toEqual([]);
});

test('links lead to the documentation, the slicers and the home page', async ({ page }) => {
  await openAsReturningVisitor(page);

  const external = {
    Documentation: 'https://github.com/hajdu-patrik/3D-Printer-Slicer-API/',
    'PrusaSlicer logo': 'https://www.prusa3d.com',
    'OrcaSlicer logo': 'https://www.orcaslicer.com'
  };

  for (const [name, url] of Object.entries(external)) {
    const link = page.getByRole('link', { name });
    await expect(link).toHaveAttribute('href', url);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noreferrer');
  }

  // The link opens the page again, which brings back the real title.
  await page.evaluate(() => {
    document.title = 'before the click';
  });
  await page.getByRole('link', { name: '3D Printer Slicer API home' }).click();
  await expect(page).toHaveTitle(/^3D Printer Slicer API/);
});

test('fits the screen without sideways scrolling', async ({ page }) => {
  await openAsReturningVisitor(page);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test('has no accessibility violations', async ({ page }) => {
  await openAsReturningVisitor(page);

  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
});

test.describe('welcome screen', () => {
  // `isVisible` looks once: a waiting assertion would also accept a screen that leaves by itself.
  test('covers the first visit only, then leaves', async ({ page, problems }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    expect(await page.getByText(welcome).isVisible()).toBe(true);
    await expect(page.getByText(welcome)).toBeHidden({ timeout: 6000 });

    await page.reload({ waitUntil: 'networkidle' });
    expect(await page.getByText(welcome).isVisible()).toBe(false);
    expect(problems).toEqual([]);
  });

  test('leaves at the first key press, so the focus never hides behind it', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    expect(await page.getByText(welcome).isVisible()).toBe(true);

    await page.keyboard.press('Tab');
    await expect(page.getByText(welcome)).toBeHidden({ timeout: 300 });
  });

  test('leaves even when storage is blocked', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get: () => {
          throw new DOMException('blocked', 'SecurityError');
        }
      });
    });
    await page.goto('/');

    await expect(page.getByText(welcome)).toBeVisible();
    await expect(page.getByText(welcome)).toBeHidden({ timeout: 6000 });
  });

  test('is skipped when the visitor asked for less motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });

    expect(await page.getByText(welcome).isVisible()).toBe(false);
  });
});

test.describe('feature cards', () => {
  test('move, and stop while focused', async ({ page }) => {
    await openAsReturningVisitor(page);
    const cards = page.getByRole('group', { name: 'Feature cards' });
    const track = cards.locator('.feature-marquee-track');
    const position = () => track.evaluate((element) => element.getBoundingClientRect().x);

    const start = await position();
    await expect.poll(position).toBeLessThan(start);

    // Tab reaches the cards after the home and documentation links.
    for (let presses = 0; presses < 3; presses += 1) {
      await page.keyboard.press('Tab');
    }
    await expect(cards).toBeFocused();
    await expect(track).toHaveCSS('animation-play-state', 'paused');

    await page.keyboard.press('ArrowRight');
    await expect.poll(() => cards.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  });

  test('stop for good where the visitor scrolls them', async ({ page }) => {
    await openAsReturningVisitor(page);
    const cards = page.getByRole('group', { name: 'Feature cards' });
    const track = cards.locator('.feature-marquee-track');
    const position = () => track.evaluate((element) => element.getBoundingClientRect().x);

    // Close to the end of a round, where the movement and the scrolling add up to an empty row.
    const roundWidth = await track.evaluate((element) => {
      const [animation] = element.getAnimations();
      animation.pause();
      animation.currentTime = 76_000;
      return (element as HTMLElement).offsetWidth / 2;
    });
    const before = await position();
    await cards.evaluate((element) => element.scrollBy(100, 0));

    await expect.poll(() => track.evaluate((element) => element.getAnimations().length)).toBe(0);
    // The same cards stay in view: the two copies are one round apart.
    const moved = (((before - 100 - (await position())) % roundWidth) + roundWidth) % roundWidth;
    expect(Math.min(moved, roundWidth - moved)).toBeLessThan(2);

    await cards.evaluate((element) => element.scrollTo(element.scrollWidth, 0));
    const gap = await cards.evaluate(
      (element) => element.getBoundingClientRect().right - element.querySelector('article:last-child')!.getBoundingClientRect().right
    );
    expect(gap).toBeLessThan(60);
  });

  test('stop also when they were scrolled before the scripts arrived', async ({ page }) => {
    let release = () => {};
    const released = new Promise<void>((resolve) => (release = resolve));
    await page.route('**/*.js', async (route) => {
      await released;
      await route.continue();
    });
    await page.addInitScript(() => localStorage.setItem('home-entry-loader-seen-v1', '1'));
    await page.goto('/', { waitUntil: 'commit' });

    const cards = page.getByRole('group', { name: 'Feature cards' });
    // Nothing can be scrolled until the stylesheet is there.
    await expect
      .poll(() =>
        cards.evaluate((element) => {
          element.scrollTo(1000, 0);
          return element.scrollLeft;
        })
      )
      .toBe(1000);
    // Lets the scroll event pass while nothing listens to it yet.
    await page.waitForTimeout(200);
    release();

    const track = cards.locator('.feature-marquee-track');
    await expect.poll(() => track.evaluate((element) => element.getAnimations().length)).toBe(0);
    expect(await cards.evaluate((element) => element.scrollLeft)).toBeGreaterThan(900);
  });

  test('become a plain row, shown once, with less motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    await expect(page.locator('.feature-marquee-track')).toHaveCSS('animation-name', 'none');
    await expect(page.locator('.feature-marquee article:visible')).toHaveCount(8);
  });
});

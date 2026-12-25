import { expect, openAsReturningVisitor, test } from './fixtures';

for (const path of ['/', '/missing', '/favicon.ico', '/robots.txt']) {
  test(`sends the security headers for ${path}`, async ({ request }) => {
    const headers = (await request.get(path)).headers();

    expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(headers['x-frame-options']).toBe('DENY');
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['permissions-policy']).toContain('camera=()');
    expect(headers['x-powered-by']).toBeUndefined();
  });
}

test('serves the files for search engines and sharing', async ({ request }) => {
  const types = {
    '/robots.txt': 'text/plain',
    '/sitemap.xml': 'application/xml',
    '/llms.txt': 'text/plain',
    '/opengraph-image.png': 'image/png',
    '/apple-touch-icon.png': 'image/png',
    '/favicon.ico': 'image/'
  };

  for (const [path, type] of Object.entries(types)) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()['content-type'], path).toContain(type);
  }
});

test('a new favicon reaches returning visitors, because its URL has no hash', async ({ request }) => {
  const { 'cache-control': cacheControl } = (await request.get('/favicon.ico')).headers();

  expect(cacheControl).not.toContain('immutable');
});

test('the image optimizer refuses images the site does not use', async ({ request }) => {
  for (const url of ['/logo.png', '/opengraph-image.png', 'https://example.com/image.png']) {
    const response = await request.get(`/_next/image?url=${encodeURIComponent(url)}&w=640&q=75`);
    expect(response.status(), url).toBe(400);
  }
});

test('the browser blocks scripts from other sites and inline event handlers', async ({ page }) => {
  await openAsReturningVisitor(page);

  const blocked = await page.evaluate(async () => {
    const directives: string[] = [];
    document.addEventListener('securitypolicyviolation', (event) => directives.push(event.effectiveDirective));

    const script = document.createElement('script');
    script.src = 'https://example.com/script.js';
    document.body.append(script);
    const button = document.createElement('button');
    button.setAttribute('onclick', 'window.handlerRan = true');
    document.body.append(button);
    button.click();

    await new Promise((resolve) => setTimeout(resolve, 300));
    return { directives: directives.sort(), handlerRan: 'handlerRan' in window };
  });

  expect(blocked).toEqual({ directives: ['script-src-attr', 'script-src-elem'], handlerRan: false });
});

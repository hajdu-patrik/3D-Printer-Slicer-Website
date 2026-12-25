import { afterEach, expect, test, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

async function loadPolicy(environment: 'development' | 'production') {
  vi.stubEnv('NODE_ENV', environment);
  vi.resetModules();
  const { default: config } = await import('../../next.config');
  const rules = await config.headers?.();
  const header = rules?.[0]?.headers.find(({ key }) => key === 'Content-Security-Policy');

  return header?.value ?? '';
}

test('the production policy allows no eval and no other site', async () => {
  const policy = await loadPolicy('production');

  expect(policy).toContain("default-src 'self'");
  expect(policy).toContain("frame-ancestors 'none'");
  expect(policy).not.toContain('unsafe-eval');
  expect(policy).not.toContain('http');
});

test('the development policy allows what the dev server needs', async () => {
  expect(await loadPolicy('development')).toContain("'unsafe-eval'");
});

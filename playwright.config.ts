import { defineConfig } from '@playwright/test';

const port = 4319;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 4,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: {
    // Set BASE_URL to run the same tests against a deployed version.
    baseURL: process.env.BASE_URL ?? `http://localhost:${port}`,
    trace: 'retain-on-failure'
  },
  // The server tests do not depend on the screen size, so one project runs them.
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'tablet', testIgnore: 'server.spec.ts', use: { viewport: { width: 768, height: 1024 } } },
    { name: 'phone', testIgnore: 'server.spec.ts', use: { viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true } }
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `npx next build && npx next start -p ${port}`,
        port,
        reuseExistingServer: false,
        timeout: 120_000
      }
});

'use client';

import RestartButton from './components/restart-button';
import StatusPage from './components/status-page';
import { siteName } from './config/site';

// Like `error.tsx`, but for errors in the layout, so it brings its own document.
export default function GlobalError() {
  return (
    <html lang="en">
      <title>{`Unexpected error | ${siteName}`}</title>
      <body className="min-h-screen bg-brand-cream text-brand-ink antialiased">
        <StatusPage
          badge="Critical Error"
          title="Unexpected application failure."
          message="Please press retry to restart the main page."
          action={<RestartButton>Retry</RestartButton>}
        />
      </body>
    </html>
  );
}

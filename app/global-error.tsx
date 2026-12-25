'use client';

import RestartButton from './components/restart-button';
import StatusPage from './components/status-page';
import { siteName } from './config/site';

// The error itself is not shown: its message is meant for developers, and React logs it.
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

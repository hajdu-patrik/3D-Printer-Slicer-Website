'use client';

import RestartButton from './components/restart-button';
import StatusPage from './components/status-page';

// The error itself is not shown: its message is meant for developers, and React logs it.
export default function AppError() {
  return (
    <StatusPage
      badge="Application Error"
      title="Something went wrong."
      message="Press try again to restart the main page."
      action={<RestartButton>Try again</RestartButton>}
    />
  );
}

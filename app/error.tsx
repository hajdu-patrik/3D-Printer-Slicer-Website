'use client';

import { useEffect } from 'react';
import RestartButton from './components/restart-button';
import StatusPage from './components/status-page';

type ErrorProps = {
  error: Error & { digest?: string };
};

export default function AppError({ error }: Readonly<ErrorProps>) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      badge="Application Error"
      title="Something went wrong."
      message="Press try again to restart the main page."
      action={<RestartButton>Try again</RestartButton>}
    />
  );
}

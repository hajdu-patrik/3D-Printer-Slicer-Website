'use client';

import { Button } from './ui/Button';

/** Loads the home page again from scratch, because the running app is in a broken state. */
export default function RestartButton({ children }: Readonly<{ children: string }>) {
  return (
    <Button variant="primary-gradient" onClick={() => globalThis.location.assign('/')}>
      {children}
    </Button>
  );
}

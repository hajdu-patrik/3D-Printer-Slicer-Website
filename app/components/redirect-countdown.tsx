'use client';

import { useEffect, useState } from 'react';

const REDIRECT_SECONDS = 3;

/** Shows the seconds left, then opens the home page. */
export default function RedirectCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    if (secondsLeft === 0) {
      // The Next.js router would load the whole document here too, after requests it then drops.
      globalThis.location.replace('/');
      return;
    }

    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);

    return () => clearTimeout(timer);
  }, [secondsLeft]);

  return <span className="font-extrabold text-brand-ink">{secondsLeft}</span>;
}

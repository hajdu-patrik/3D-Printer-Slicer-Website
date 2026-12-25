'use client';

import { useEffect, useState, type ComponentPropsWithoutRef } from 'react';
import { siteName } from '../config/site';
import { claimFirstVisit } from './first-visit';

type Phase = 'hidden' | 'visible' | 'fading';

const VISIBLE_MS = 2200;
const FADE_MS = 500;

type PageEntryLoaderProps = {
  /**
   * Made on the server, so the image code of Next.js stays there. These are attributes and not an
   * `<img>` element, because React would preload an element for returning visitors too.
   */
  logo: ComponentPropsWithoutRef<'img'>;
};

/** The welcome screen of a first visit. */
export default function PageEntryLoader({ logo }: Readonly<PageEntryLoaderProps>) {
  const [phase, setPhase] = useState<Phase>('hidden');

  useEffect(() => {
    // It is only an entry animation, so visitors who asked for less motion skip it.
    if (!globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches && claimFirstVisit()) {
      setPhase('visible');
    }
  }, []);

  useEffect(() => {
    if (phase === 'hidden') {
      return;
    }

    const timer =
      phase === 'visible'
        ? setTimeout(() => setPhase('fading'), VISIBLE_MS)
        : setTimeout(() => setPhase('hidden'), FADE_MS);
    // A key press can move the focus, which must not end up behind the welcome screen.
    const leave = () => setPhase('hidden');
    globalThis.addEventListener('keydown', leave);

    return () => {
      clearTimeout(timer);
      globalThis.removeEventListener('keydown', leave);
    };
  }, [phase]);

  if (phase === 'hidden') {
    return null;
  }

  return (
    <div
      role="status"
      className={`fixed inset-0 z-9999 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_top,#ffe8d2_0%,#fff8f1_46%)] transition-opacity duration-500 ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <img {...logo} alt={logo.alt} />
      <p className="mt-4 px-4 text-center text-2xl text-balance font-black tracking-tight text-brand-ink sm:text-3xl">
        Welcome to {siteName}
      </p>
      <div className="mt-8 h-2 w-64 overflow-hidden rounded-full border border-brand-ink/30 bg-white/70">
        <span className="loader-progress block h-full w-full bg-linear-to-r/srgb from-brand-peach to-brand-coral" />
      </div>
    </div>
  );
}

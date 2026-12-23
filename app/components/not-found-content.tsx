'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Button from './ui/Button';
import { documentationUrl } from '../config/links';
import githubIcon from '../../public/GitHub.webp';
import logo from '../../public/logo.png';

const REDIRECT_SECONDS = 3;

export default function NotFoundContent() {
  const router = useRouter();
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSecondsLeft((current) => (current > 0 ? current - 1 : 0));
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (secondsLeft === 0) {
      router.replace('/');
    }
  }, [router, secondsLeft]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#ffe8d2_0%,#fff8f1_46%)] pb-14">
      <header className="mx-auto flex w-[min(1240px,94vw)] items-center justify-between py-6">
        <Link className="inline-flex items-center gap-3" href="/" aria-label="3D Printer Slicer API home">
          {/* sizes is intentionally larger than the 44px shown size: this round logo has fine
              text detail that visibly softens in AVIF/WebP below ~128px source width. */}
          <Image
            src={logo}
            alt="3D Printer Slicer API icon"
            width={44}
            height={44}
            sizes="128px"
            quality={90}
            preload
            fetchPriority="high"
            className="rounded-full shadow-soft"
          />
          <span className="text-base font-extrabold tracking-tight text-brand-ink sm:text-lg">
            3D Printer Slicer API
          </span>
        </Link>
      </header>

      <section className="mx-auto w-[min(820px,92vw)] py-20">
        <div className="rounded-2xl border-2 border-brand-ink bg-white p-8 shadow-soft sm:p-10">
          <p className="inline-block rounded-full border-2 border-brand-ink bg-brand-peach px-4 py-2 text-xs font-bold uppercase tracking-wide text-brand-ink sm:text-sm">
            Error 404
          </p>

          <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-brand-ink sm:text-5xl sm:leading-none">
            This page was not found.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-700 sm:text-lg sm:leading-7">
            You will be redirected to the original homepage in{' '}
            <span className="font-extrabold text-brand-ink">{secondsLeft}</span> seconds.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button as="link" variant="primary-gradient" href="/">
              Go back now
            </Button>
            <Button as="a" variant="secondary-doc" href={documentationUrl} target="_blank" rel="noreferrer">
              <Image
                src={githubIcon}
                alt=""
                aria-hidden
                width={18}
                height={18}
                loading="eager"
                className="h-[18px] w-[18px] object-contain"
              />
              Documentation
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

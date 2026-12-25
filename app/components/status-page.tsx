import type { ReactNode } from 'react';
import DocumentationLink from './documentation-link';
import SiteBrand from './site-brand';

type StatusPageProps = {
  badge: string;
  title: string;
  message: ReactNode;
  action: ReactNode;
};

/** The shared layout of the 404, `error` and `global-error` pages. */
export default function StatusPage({ badge, title, message, action }: Readonly<StatusPageProps>) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#ffe8d2_0%,#fff8f1_46%)] pb-14">
      <header className="mx-auto flex w-[min(1240px,94vw)] items-center justify-between py-6">
        <SiteBrand variant="status" />
      </header>

      <section className="mx-auto w-[min(820px,92vw)] py-20">
        <div className="rounded-2xl border-2 border-brand-ink bg-white p-8 shadow-soft sm:p-10">
          <p className="inline-block rounded-full border-2 border-brand-ink bg-brand-peach px-4 py-2 text-xs font-bold uppercase tracking-wide text-brand-ink sm:text-sm">
            {badge}
          </p>
          <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-brand-ink sm:text-5xl sm:leading-none">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-700 sm:text-lg sm:leading-7">{message}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {action}
            <DocumentationLink variant="secondary-doc" />
          </div>
        </div>
      </section>
    </main>
  );
}

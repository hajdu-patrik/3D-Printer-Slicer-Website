import type { Metadata } from 'next';
import RedirectCountdown from './components/redirect-countdown';
import StatusPage from './components/status-page';
import { ButtonLink } from './components/ui/Button';

// Next.js adds `noindex` by itself; the layout's canonical and robots values must not apply here.
export const metadata: Metadata = {
  title: 'Page not found',
  alternates: null,
  robots: null
};

export default function NotFound() {
  return (
    <StatusPage
      badge="Error 404"
      title="This page was not found."
      message={
        <>
          You will be redirected to the original homepage in <RedirectCountdown /> seconds.
        </>
      }
      action={
        <ButtonLink variant="primary-gradient" href="/">
          Go back now
        </ButtonLink>
      }
    />
  );
}

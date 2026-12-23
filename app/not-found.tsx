import type { Metadata } from 'next';
import NotFoundContent from './components/not-found-content';

// Next.js adds `noindex` by itself; the layout's canonical and robots values must not apply here.
export const metadata: Metadata = {
  title: 'Page not found',
  alternates: null,
  robots: null
};

export default function NotFound() {
  return <NotFoundContent />;
}

import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import SiteBrand from '../../app/components/site-brand';
import { Button, ButtonLink, ExternalButtonLink } from '../../app/components/ui/Button';
import AppError from '../../app/error';
import GlobalError from '../../app/global-error';
import FeatureMarquee from '../../app/home/feature-marquee';
import { featureCards } from '../../app/home/feature-cards';
import NotFound from '../../app/not-found';

const render = (node: ReactNode) => renderToStaticMarkup(node);

test('a button does not submit forms by default', () => {
  expect(render(<Button variant="primary-gradient">Go</Button>)).toMatch(/^<button type="button" class="[^"]+">Go<\/button>$/);
});

test('only external links open a new tab, without a referrer', () => {
  expect(render(<ButtonLink variant="media" href="/">Home</ButtonLink>)).not.toContain('target');
  expect(render(<ExternalButtonLink variant="media" href="https://example.com">Out</ExternalButtonLink>)).toContain(
    'target="_blank" rel="noreferrer"'
  );
});

test('the brand links home in both sizes', () => {
  expect(render(<SiteBrand variant="home" />)).toContain('width="60"');
  expect(render(<SiteBrand variant="status" />)).toContain('width="44"');
  expect(render(<SiteBrand variant="status" />)).toContain('href="/"');
});

test('the second set of feature cards is hidden from assistive technology', () => {
  const html = render(<FeatureMarquee />);

  expect(html.match(/<article aria-hidden="false"/g)).toHaveLength(featureCards.length);
  expect(html.match(/<article aria-hidden="true"/g)).toHaveLength(featureCards.length);
});

test('status pages show their own text and never the error message', () => {
  const error = new Error('secret internals');

  expect(render(<NotFound />)).toContain('This page was not found.');
  expect(render(<AppError error={error} />)).toContain('Something went wrong.');
  expect(render(<AppError error={error} />)).not.toContain(error.message);
  expect(render(<GlobalError />)).toContain('Please press retry to restart the main page.');
});

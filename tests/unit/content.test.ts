import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import * as links from '../../app/config/links';
import { featureCards } from '../../app/home/feature-cards';
import { slicingEngines } from '../../app/home/slicing-engines';
import { structuredData, toInlineJson } from '../../app/home/structured-data';
import robots from '../../app/robots';
import sitemap from '../../app/sitemap';
import packageJson from '../../package.json';

const read = (name: string) => readFileSync(new URL(`../../${name}`, import.meta.url), 'utf8');

test('every link uses https', () => {
  for (const url of Object.values(links)) {
    expect(new URL(url).protocol).toBe('https:');
  }
});

test('feature cards have unique titles and a description', () => {
  expect(new Set(featureCards.map((card) => card.title)).size).toBe(featureCards.length);
  expect(featureCards.every((card) => card.description.length > 0)).toBe(true);
});

test('the page and llms.txt name every file format of the API', () => {
  const card = featureCards.find(({ title }) => title === '3D and CAD File Formats');

  for (const format of ['STL', 'OBJ', '3MF', 'PLY', 'STEP', 'IGS', 'ZIP']) {
    expect(card?.description).toContain(format);
    expect(read('public/llms.txt')).toContain(format);
  }
});

test('each engine names a pinned version', () => {
  expect(slicingEngines.map((engine) => engine.name)).toEqual(['PrusaSlicer', 'OrcaSlicer']);

  for (const engine of slicingEngines) {
    expect(engine.version).toMatch(/^v\d+\.\d+\.\d+$/);
    expect(new Set([engine.version, ...(engine.description.match(/v\d+(\.\d+)+/g) ?? [])]).size).toBe(1);
  }
});

test('structured data lists the feature cards and survives the inline encoding', () => {
  const application = structuredData.find((entry) => entry['@type'] === 'SoftwareApplication');

  expect(application?.featureList).toEqual(featureCards.map((card) => card.title));
  expect(JSON.parse(toInlineJson(structuredData))).toEqual(structuredData);
});

test('inline JSON cannot close its script element', () => {
  const value = { text: '</script><script>alert(1)</script><!--' };

  expect(toInlineJson(value)).not.toContain('<');
  expect(JSON.parse(toInlineJson(value))).toEqual(value);
});

test('robots and sitemap point at the live site', () => {
  expect(robots().sitemap).toBe(`${links.siteUrl}/sitemap.xml`);
  expect(sitemap().map((entry) => entry.url)).toEqual([`${links.siteUrl}/`]);
});

test('the newest changelog entry is the package version', () => {
  expect(/^## \[(.+?)\]/m.exec(read('CHANGELOG.md'))?.[1]).toBe(packageJson.version);
});

test('the README badges name the installed versions', () => {
  const { dependencies, devDependencies } = packageJson;
  const readme = read('README.md');

  expect(readme).toContain(`Next.js_${dependencies.next.replace('^', '')}-`);
  expect(readme).toContain(`React-${dependencies.react}-`);
  expect(readme).toContain(`TypeScript-${devDependencies.typescript}-`);
  expect(readme).toContain(`TailwindCSS_${devDependencies.tailwindcss}-`);
});

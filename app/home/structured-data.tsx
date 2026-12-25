import { documentationUrl, siteUrl } from '../config/links';
import { siteName } from '../config/site';
import { featureCards } from './feature-cards';

const description =
  'Modern API for automated FDM and SLA slicing, 3D model preparation, orientation, and pricing workflows.';

export const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
    description,
    inLanguage: 'en',
    publisher: {
      '@type': 'Organization',
      name: siteName
    }
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: siteName,
    description,
    url: siteUrl,
    applicationCategory: 'DeveloperApplication',
    featureList: featureCards.map((feature) => feature.title),
    softwareHelp: {
      '@type': 'CreativeWork',
      url: documentationUrl
    }
  }
];

/** JSON for an inline script: an escaped `<` cannot close the script element early. */
export function toInlineJson(value: unknown): string {
  return JSON.stringify(value).replaceAll('<', String.raw`\u003c`);
}

/** Describes the site to search engines. */
export default function StructuredData() {
  return structuredData.map((entry) => (
    <script
      key={entry['@type']}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: toInlineJson(entry) }}
    />
  ));
}

import { getImageProps } from 'next/image';
import { ExternalButtonLink } from '../components/ui/Button';
import type { SlicingEngine } from './slicing-engines';

export default function EngineCard({ engine }: Readonly<{ engine: SlicingEngine }>) {
  const { name, version, url, logo, description, cardClassName } = engine;
  // The attributes alone: the client-side code of `next/image` would add nothing here.
  const { props: logoProps } = getImageProps({
    src: logo,
    alt: `${name} logo`,
    width: 500,
    height: 500,
    sizes: '224px',
    className:
      'relative z-10 mx-auto h-full w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-110'
  });

  return (
    <article className={`relative rounded-2xl border-2 border-brand-ink p-5 shadow-soft sm:p-6 ${cardClassName}`}>
      <ExternalButtonLink variant="media" href={url}>
        <span className="absolute right-3 top-3 z-20 rounded-full border border-brand-ink bg-brand-peach px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-ink">
          Integrated
        </span>
        <img {...logoProps} alt={logoProps.alt} />
      </ExternalButtonLink>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-extrabold text-brand-ink">{`We currently integrate with ${name} ${version}`}</h3>
        <span className="rounded-full border border-brand-ink bg-brand-peach/75 px-3 py-1 text-xs font-bold text-brand-ink">
          Pinned version
        </span>
      </div>
      <p className="mt-3 text-sm leading-7 text-neutral-700 sm:text-base sm:leading-6">{description}</p>
    </article>
  );
}

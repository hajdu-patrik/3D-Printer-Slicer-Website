import { featureCards } from './feature-cards';
import MarqueeScroller from './marquee-scroller';
import { engineCardClassNames } from './slicing-engines';

/** The second copy lets the row restart without a visible jump, so assistive technology skips it. */
const copies = [
  { id: 'cards', hidden: false },
  { id: 'loop', hidden: true }
];

export default function FeatureMarquee() {
  return (
    <MarqueeScroller
      className="feature-marquee mt-5 rounded-3xl backdrop-blur-xs sm:p-6"
      role="group"
      aria-label="Feature cards"
      tabIndex={0}
    >
      <div className="feature-marquee-track">
        <div className="feature-marquee-row">
          {copies.map(({ id, hidden }) =>
            featureCards.map(({ title, description }, index) => (
              <article
                key={`${id}-${title}`}
                aria-hidden={hidden}
                className={`h-full w-[min(320px,82vw)] shrink-0 rounded-2xl border-2 border-brand-ink p-6 ${
                  index % 2 === 0 ? engineCardClassNames.prusa : engineCardClassNames.orca
                }`}
              >
                <h3 className="text-lg font-extrabold text-brand-ink">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-neutral-700 sm:text-base sm:leading-6">{description}</p>
              </article>
            ))
          )}
        </div>
      </div>
    </MarqueeScroller>
  );
}

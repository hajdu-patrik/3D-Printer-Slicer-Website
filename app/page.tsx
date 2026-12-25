import { getImageProps } from 'next/image';
import DocumentationLink from './components/documentation-link';
import SiteBrand from './components/site-brand';
import { siteName } from './config/site';
import EngineCard from './home/engine-card';
import FeatureMarquee from './home/feature-marquee';
import PageEntryLoader from './home/page-entry-loader';
import { slicingEngines } from './home/slicing-engines';
import StructuredData from './home/structured-data';
import logo from '../public/logo.png';

const { props: welcomeLogo } = getImageProps({
  src: logo,
  alt: `${siteName} icon`,
  width: 250,
  height: 250,
  sizes: '250px',
  quality: 90,
  loading: 'eager',
  fetchPriority: 'high',
  draggable: false,
  className: 'rounded-full border-2 border-brand-ink bg-white p-1 shadow-soft'
});

const shellClassName = 'mx-auto w-[min(1120px,92vw)]';

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,#ffe8d2_0%,#fff8f1_46%)] pb-14">
        <header className={`${shellClassName} flex items-center justify-between gap-3 py-6`}>
          <SiteBrand variant="home" />
          <div className="flex shrink-0 items-center gap-3">
            <DocumentationLink variant="primary-home" />
          </div>
        </header>

        <main>
          <section className={`${shellClassName} py-10 sm:py-14`}>
            <div className="relative max-w-6xl sm:pr-44 lg:pr-52">
              <h1 className="mt-5 max-w-5xl text-3xl font-black leading-tight tracking-tight text-brand-ink sm:text-4xl sm:leading-10 lg:text-5xl lg:leading-none">
                Production-ready slicing automation and pricing intelligence for modern 3D print platforms.
              </h1>
            </div>
            <p className="mt-5 max-w-5xl text-base leading-8 text-neutral-700 sm:text-lg sm:leading-7">
              Transform CAD and mesh inputs into printable outputs through a single API.
              The platform streamlines 3D model preparation, model orientation, slicing execution, and cost estimation
              for reliable FDM and SLA manufacturing workflows.
            </p>
          </section>

          <section className={`${shellClassName} pb-14`} aria-label="API features">
            <div className="relative max-w-6xl sm:pr-40 lg:pr-48">
              <h2 className="text-2xl font-black tracking-tight text-brand-ink sm:text-3xl">
                Complete capability stack for production-grade slicing automation.
              </h2>
            </div>
            <p className="mt-3 max-w-5xl text-base font-semibold leading-8 text-brand-ink sm:text-lg sm:leading-7">
              End-to-end print workflow intelligence, from 3D and CAD intake to engine-level slicing and pricing output.
            </p>
            <p className="mt-1 max-w-5xl text-sm leading-7 text-neutral-700 sm:text-base sm:leading-6">
              Designed for platform teams that need predictable, high-throughput, API-first 3D manufacturing operations.
            </p>
            <FeatureMarquee />
          </section>

          <section className={`${shellClassName} pb-10 sm:pb-14`} aria-label="Supported slicing engines">
            <div className="relative max-w-6xl sm:pr-48 lg:pr-56">
              <h2 className="mt-4 text-2xl font-black tracking-tight text-brand-ink sm:text-3xl">
                Built for PrusaSlicer and OrcaSlicer production workflows.
              </h2>
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-neutral-700 sm:text-base sm:leading-6">
              The API currently runs validated integrations with both engines below. Each engine is pinned to
              a tested version to preserve compatibility and deployment reliability.
            </p>

            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {slicingEngines.map((engine) => (
                <EngineCard key={engine.name} engine={engine} />
              ))}
            </div>
          </section>
        </main>
      </div>
      <PageEntryLoader logo={welcomeLogo} />
    </>
  );
}

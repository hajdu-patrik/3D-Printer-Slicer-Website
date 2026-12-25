import type { StaticImageData } from 'next/image';
import { orcaSlicerUrl, prusaSlicerUrl } from '../config/links';
import orcaSlicerLogo from '../../public/OrcaSlicer.webp';
import prusaSlicerLogo from '../../public/PrusaSlicer.webp';

export type SlicingEngine = {
  name: string;
  /** The version pinned in the API's Dockerfile. */
  version: string;
  url: string;
  logo: StaticImageData;
  description: string;
  cardClassName: string;
};

/** The card background of each engine; the feature cards alternate between the same two. */
export const engineCardClassNames = {
  prusa: 'bg-linear-to-b/srgb from-white to-[#fff4eb]',
  orca: 'bg-linear-to-b/srgb from-white to-[#ebf8ff]'
};

export const slicingEngines: SlicingEngine[] = [
  {
    name: 'PrusaSlicer',
    version: 'v2.8.1',
    url: prusaSlicerUrl,
    logo: prusaSlicerLogo,
    description:
      'Pinned to a tested release, ensuring controlled upgrades with low regression risk across active workloads.',
    cardClassName: engineCardClassNames.prusa
  },
  {
    name: 'OrcaSlicer',
    version: 'v2.3.1',
    url: orcaSlicerUrl,
    logo: orcaSlicerLogo,
    description:
      'The current project integration targets the official v2.3.1 release for predictable rollouts and consistent slicing behavior.',
    cardClassName: engineCardClassNames.orca
  }
];

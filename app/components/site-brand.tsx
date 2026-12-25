import { siteName } from '../config/site';
import logo from '../../public/logo-small.webp';

type SiteBrandVariant = 'home' | 'status';

const variants: Record<SiteBrandVariant, { logoSize: number; logoClassName: string; nameClassName: string }> = {
  home: {
    logoSize: 60,
    logoClassName: 'shrink-0 select-none rounded-full shadow-soft max-sm:h-12 max-sm:w-12',
    nameClassName: 'text-base font-extrabold tracking-tight text-brand-ink sm:text-xl'
  },
  status: {
    logoSize: 44,
    logoClassName: 'rounded-full shadow-soft',
    nameClassName: 'text-base font-extrabold tracking-tight text-brand-ink sm:text-lg'
  }
};

export default function SiteBrand({ variant }: Readonly<{ variant: SiteBrandVariant }>) {
  const { logoSize, logoClassName, nameClassName } = variants[variant];

  return (
    <a className="inline-flex items-center gap-3" href="/" aria-label={`${siteName} home`}>
      {/* A small file made for this size: the error pages run in the browser, and resizing the
          full logo there would add the image code of Next.js to every visit. */}
      <img
        src={logo.src}
        alt={`${siteName} icon`}
        width={logoSize}
        height={logoSize}
        fetchPriority="high"
        draggable={false}
        className={logoClassName}
      />
      <span className={nameClassName}>{siteName}</span>
    </a>
  );
}

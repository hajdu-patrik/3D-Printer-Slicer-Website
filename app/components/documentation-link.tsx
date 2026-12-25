import { ExternalButtonLink } from './ui/Button';
import { documentationUrl } from '../config/links';
import githubIcon from '../../public/GitHub.webp';

type DocumentationLinkProps = {
  variant: 'primary-home' | 'secondary-doc';
};

export default function DocumentationLink({ variant }: Readonly<DocumentationLinkProps>) {
  return (
    <ExternalButtonLink variant={variant} href={documentationUrl}>
      <img
        src={githubIcon.src}
        alt=""
        width={18}
        height={18}
        // The home header is too narrow for the icon on the smallest phones.
        className={`h-[18px] w-[18px] object-contain ${variant === 'primary-home' ? 'max-[359px]:hidden' : ''}`}
      />
      Documentation
    </ExternalButtonLink>
  );
}

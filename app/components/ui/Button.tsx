import type { ComponentPropsWithoutRef } from 'react';

/**
 * One variant per use: Documentation in the header, the main action of the status pages,
 * Documentation on the status pages, and the slicer logo links. Transitions list only the
 * properties that change on hover.
 */
export type ButtonVariant = 'primary-home' | 'primary-gradient' | 'secondary-doc' | 'media';

const variantClassName: Record<ButtonVariant, string> = {
  'primary-home':
    'inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-ink bg-white px-3.5 py-3 text-sm font-bold text-brand-ink transition-[transform,filter] duration-150 ease-in-out hover:-translate-y-0.5 hover:brightness-105 sm:px-5',
  'primary-gradient':
    'inline-flex items-center justify-center rounded-xl border-2 border-brand-ink bg-linear-to-b/srgb from-brand-coral to-[#ee9160] px-5 py-3 text-sm font-bold text-brand-ink transition-[transform,filter] duration-150 ease-in-out hover:-translate-y-0.5 hover:brightness-105',
  'secondary-doc':
    'inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-ink bg-white px-5 py-3 text-sm font-bold text-brand-ink transition-[transform,background-color] duration-150 ease-in-out hover:-translate-y-0.5 hover:bg-[#fff1e4]',
  media: 'group relative z-10 flex h-52 items-center justify-center overflow-hidden transition-transform hover:-translate-y-0.5 sm:h-56'
};

type WithVariant<Props> = Omit<Props, 'className'> & { variant: ButtonVariant };

export function Button({ variant, ...rest }: Readonly<WithVariant<ComponentPropsWithoutRef<'button'>>>) {
  return <button type="button" className={variantClassName[variant]} {...rest} />;
}

export function ButtonLink({ variant, ...rest }: Readonly<WithVariant<ComponentPropsWithoutRef<'a'>>>) {
  return <a className={variantClassName[variant]} {...rest} />;
}

/** A link to another site: opens in a new tab and shares neither the opener nor the referrer. */
export function ExternalButtonLink(props: Readonly<WithVariant<ComponentPropsWithoutRef<'a'>>>) {
  return <ButtonLink target="_blank" rel="noreferrer" {...props} />;
}

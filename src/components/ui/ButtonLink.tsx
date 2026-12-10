import Link from 'next/link';
import type { ComponentProps } from 'react';

type Variant = 'primary' | 'secondary';

const base =
  'inline-flex h-11 items-center gap-2 rounded-md px-4 text-small font-medium transition-colors transition-quick';

const variants: Record<Variant, string> = {
  primary: 'bg-fg text-bg hover:bg-accent hover:text-accent-fg',
  secondary: 'border border-border-strong text-fg hover:border-fg',
};

type Props = ComponentProps<typeof Link> & { variant?: Variant };

/** A link styled as a button. 44px tall to meet touch-target size on mobile. */
export function ButtonLink({ variant = 'primary', className = '', ...props }: Props) {
  return <Link data-magnetic="" className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

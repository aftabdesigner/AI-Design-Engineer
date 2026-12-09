import { ViewTransition } from 'react';

type Props = { slug: string; className?: string; children: React.ReactNode };

/**
 * The 4:3 cover frame shared by the work card and the case-study hero.
 * The same view-transition name on both makes the cover morph between pages.
 */
export function CoverFrame({ slug, className = '', children }: Props) {
  return (
    <ViewTransition name={`cover-${slug}`} share="morph" default="none">
      <div className={`relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-surface-sunk ${className}`}>
        {children}
      </div>
    </ViewTransition>
  );
}

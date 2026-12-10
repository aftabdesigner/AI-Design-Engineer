import { ViewTransition } from 'react';

type Props = {
  slug: string;
  className?: string;
  /** Cursor reveal + 3D tilt (CoverEffects). Off for the big case-study hero. */
  interactive?: boolean;
  children: React.ReactNode;
};

/**
 * The 4:3 cover frame shared by the work card and the case-study hero.
 * The same view-transition name on both makes the cover morph between pages.
 * Inside, the image sits on a slightly taller layer that drifts as you scroll (.cover-parallax).
 * Interactive frames rest in grey ink; the cursor paints the real colours back in (.cover-ink).
 */
export function CoverFrame({ slug, className = '', interactive = true, children }: Props) {
  return (
    <ViewTransition name={`cover-${slug}`} share="morph" default="none">
      <div
        data-cover={interactive ? '' : undefined}
        className={`relative aspect-[4/3] overflow-clip rounded-lg border border-border bg-surface-sunk ${className}`}
      >
        <div className="cover-parallax absolute inset-x-0 -inset-y-[6%]">{children}</div>
        {interactive && <span aria-hidden="true" className="cover-ink" />}
      </div>
    </ViewTransition>
  );
}

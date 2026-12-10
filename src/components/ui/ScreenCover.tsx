import Image from 'next/image';
import type { WorkMeta } from '@/types/work';

type Props = {
  screens: NonNullable<WorkMeta['screens']>;
  /** Rendered width of one screen, for next/image. */
  sizes?: string;
  preload?: boolean;
};

const DIR = [-1, 0, 1];

/**
 * One cover style for every project: real app screens, flat, side by side on the same
 * neutral panel. The middle one sits a little higher. Colour comes from the app itself.
 * In an interactive frame the phones tilt toward the cursor and fan out (see .screen-phone).
 */
export function ScreenCover({ screens, sizes = '(min-width: 768px) 200px, 30vw', preload = false }: Props) {
  return (
    <div className="screen-cover absolute inset-0 flex items-center justify-center gap-[3.5%] bg-surface-sunk">
      {screens.slice(0, 3).map((s, i) => (
        <div
          key={s.src}
          style={{ '--dir': DIR[i], '--lift': i === 1 ? '-5%' : '5%' } as React.CSSProperties}
          className="screen-phone relative aspect-[9/19.5] w-[27%] shrink-0 overflow-hidden rounded-[9%/4.2%] border border-border-strong bg-surface shadow-[0_24px_48px_-28px_rgb(0_0_0/0.45)]"
        >
          <Image src={s.src} alt={s.alt} fill sizes={sizes} preload={preload && i === 1} className="object-cover object-top" />
        </div>
      ))}
    </div>
  );
}

import Image from 'next/image';
import type { WorkMeta } from '@/types/work';

type Props = {
  screens: NonNullable<WorkMeta['screens']>;
  /** Rendered width of one screen, for next/image. */
  sizes?: string;
  preload?: boolean;
};

/**
 * One cover style for every project: real app screens, flat, side by side on the same
 * neutral panel. The middle one sits a little higher. Colour comes from the app itself.
 */
export function ScreenCover({ screens, sizes = '(min-width: 768px) 200px, 30vw', preload = false }: Props) {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[3.5%] bg-surface-sunk transition-transform transition-base group-hover:scale-[1.03]">
      {screens.slice(0, 3).map((s, i) => (
        <div
          key={s.src}
          className={`relative aspect-[9/19.5] w-[27%] shrink-0 overflow-hidden rounded-[9%/4.2%] border border-border-strong bg-surface shadow-[0_24px_48px_-28px_rgb(0_0_0/0.45)] ${
            i === 1 ? '-translate-y-[5%]' : 'translate-y-[5%]'
          }`}
        >
          <Image src={s.src} alt={s.alt} fill sizes={sizes} preload={preload && i === 1} className="object-cover object-top" />
        </div>
      ))}
    </div>
  );
}

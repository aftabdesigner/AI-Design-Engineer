import Image from 'next/image';
import type { WorkEntry } from '@/types/work';
import { ScreenCover } from './ScreenCover';

type Props = {
  work: WorkEntry;
  /** next/image sizes for the whole cover (fallback image). */
  sizes: string;
  /** next/image sizes for one screen in the shared screen layout. */
  screenSizes?: string;
  preload?: boolean;
};

/** The cover inside a CoverFrame: the shared screen layout when the project has screens, else its cover image. */
export function WorkCover({ work, sizes, screenSizes, preload = false }: Props) {
  if (work.screens?.length) return <ScreenCover screens={work.screens} sizes={screenSizes} preload={preload} />;
  return (
    <Image
      src={work.cover.src}
      alt={work.cover.alt}
      fill
      sizes={sizes}
      preload={preload}
      className="object-cover transition-transform transition-base group-hover:scale-[1.03]"
    />
  );
}

import Image from 'next/image';

const SCREENS = [
  'phone-cleaner/01-home',
  'wallhub/05-home',
  'coinify/04-home',
  'wallhub/13-ai-creator',
  'phone-cleaner/02-junk-found',
  'coinify/12-all-coins',
  'wallhub/08-24-hours',
  'coinify/14-sort-filter',
  'phone-cleaner/03-battery',
  'wallhub/07-category',
  'coinify/16-recent-scans',
  'wallhub/12-set-wallpaper',
  'coinify/13-folder',
  'wallhub/14-favorites',
];

/**
 * A band of real screens from shipped apps, sliding past on its own, slightly tilted.
 * Pure CSS (two copies of the row, translated by half), never pauses, still with
 * reduced motion. Decorative: the same screens are in the case studies with proper alt text.
 */
export function ScreenStrip() {
  const row = [...SCREENS, ...SCREENS];
  return (
    <div aria-hidden="true" className="screen-strip relative overflow-clip py-10 lg:py-16">
      <div className="screen-strip-tilt">
        <ul className="screen-strip-track flex w-max gap-4 pr-4 lg:gap-6 lg:pr-6">
          {row.map((s, i) => (
            <li
              key={i}
              className="relative aspect-[9/19.5] w-[7.5rem] shrink-0 overflow-hidden rounded-[1.1rem] border border-border-strong bg-surface shadow-[0_24px_48px_-28px_rgb(0_0_0/0.45)] lg:w-[11rem] lg:rounded-[1.5rem]"
            >
              <Image src={`/work/${s}.webp`} alt="" fill sizes="(min-width: 1024px) 176px, 120px" className="object-cover object-top" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

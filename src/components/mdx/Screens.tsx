import Image from 'next/image';

type Shot = { src: string; alt: string };
type Props = { title: string; shots: Shot[]; children?: React.ReactNode };

/**
 * A group of phone screens. Scrolls sideways on small screens (snap, no JS),
 * becomes a grid from tablet up. Breaks out of the reading column to use the page width.
 */
export function Screens({ title, shots, children }: Props) {
  return (
    <figure className="reveal my-12">
      <figcaption>
        <h3 className="text-h3 font-semibold text-fg">{title}</h3>
        {children && <div className="mt-2 max-w-[68ch] text-body text-fg-muted [&>p]:mb-0">{children}</div>}
      </figcaption>
      <ul
        className="-mx-[var(--page-gutter)] mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--page-gutter)] pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0"
        tabIndex={0}
        aria-label={`${title} screens`}
      >
        {shots.map((shot) => (
          <li key={shot.src} className="w-[44%] shrink-0 snap-start md:w-auto">
            <div className="relative aspect-[9/20] overflow-hidden rounded-lg border border-border bg-surface-sunk">
              <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 768px) 260px, 44vw" className="object-cover" />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

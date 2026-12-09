import Image from 'next/image';

type Props = {
  title: string;
  /** Why this was the right call — the part reviewers care about. */
  why: string;
  image?: { src: string; alt: string };
  children: React.ReactNode;
};

/** A design decision: what was done, why, and optionally a 4:3 image of it. */
export function Decision({ title, why, image, children }: Props) {
  return (
    <section className="reveal my-10 border-t border-border pt-6">
      <h3 className="text-h3 font-semibold text-fg">{title}</h3>
      <div className="mt-3 text-body-lg text-fg-muted [&>p]:mb-0">{children}</div>
      <p className="mt-4 border-l-2 border-accent pl-4 text-body text-fg">
        <span className="font-mono text-micro uppercase tracking-wide text-fg-subtle">Why · </span>
        {why}
      </p>
      {image && (
        <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-lg border border-border bg-surface-sunk">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 680px, 100vw" className="object-cover" />
        </div>
      )}
    </section>
  );
}

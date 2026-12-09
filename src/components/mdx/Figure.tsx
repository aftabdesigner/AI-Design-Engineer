import Image from 'next/image';

type Props = { src: string; alt: string; caption?: string };

/** A 4:3 image with an optional caption. */
export function Figure({ src, alt, caption }: Props) {
  return (
    <figure className="reveal my-10">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-surface-sunk">
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 680px, 100vw" className="object-cover" />
      </div>
      {caption && <figcaption className="mt-3 text-small text-fg-subtle">{caption}</figcaption>}
    </figure>
  );
}

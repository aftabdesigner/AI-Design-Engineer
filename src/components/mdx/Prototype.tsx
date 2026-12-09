'use client';

import Image from 'next/image';
import { useState } from 'react';

type Props = { src: string; poster: string; title: string };

/**
 * Click-to-load prototype. The iframe (and its fonts and scripts) only loads after
 * the visitor asks for it, so it never costs the case study's load time.
 */
export function Prototype({ src, poster, title }: Props) {
  const [active, setActive] = useState(false);

  return (
    <figure className="my-12">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-surface-sunk">
        {active ? (
          <iframe src={src} title={title} className="absolute inset-0 size-full" />
        ) : (
          <>
            <Image src={poster} alt="" fill sizes="(min-width: 768px) 680px, 100vw" className="object-cover" />
            <button
              type="button"
              onClick={() => setActive(true)}
              className="absolute inset-0 m-auto h-11 w-fit rounded-md bg-fg px-5 text-small font-medium text-bg transition-colors transition-quick hover:bg-accent hover:text-accent-fg"
            >
              Try the prototype
            </button>
          </>
        )}
      </div>
      <figcaption className="mt-3 text-small text-fg-subtle">{title}. Built as an interactive HTML prototype for testing.</figcaption>
    </figure>
  );
}

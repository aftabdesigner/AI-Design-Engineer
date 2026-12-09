'use client';

import { useEffect, useState } from 'react';

/**
 * Sticky wrapper that slides the header away while you scroll down and brings it
 * back as soon as you scroll up (or tab into it). Also hosts the reading-progress line.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return; // ignore jitter
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="read-progress" aria-hidden="true" />
      <header
        style={{ viewTransitionName: 'site-header' }}
        data-hidden={hidden || undefined}
        className="site-header sticky top-0 z-30 pt-3 print:hidden"
      >
        {children}
      </header>
    </>
  );
}

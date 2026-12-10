'use client';

import { useEffect, useState } from 'react';
import { Monogram } from '@/components/ui/Monogram';
import { site } from '@/lib/site';

const MIN_MS = 1400; // long enough to read the name, short enough not to annoy
const MAX_WAIT_MS = 3000; // never wait longer than this for fonts
const EXIT_MS = 700;

/**
 * Full loading screen, first page of a visit only (ThemeScript decides, before paint).
 * The page renders and loads underneath the whole time; this only covers it.
 * Counts to 100 once fonts are ready (or after 3s), then wipes up and the hero animates in.
 */
export function Loader() {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.loading !== '1') return;

    let ready = false;
    let raf = 0;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    void document.fonts.ready.then(() => (ready = true));
    const cap = setTimeout(() => (ready = true), MAX_WAIT_MS);
    const start = performance.now();

    const tick = (now: number) => {
      const timeProgress = Math.min(1, (now - start) / MIN_MS);
      const shown = ready ? timeProgress : Math.min(timeProgress, 0.9);
      setCount(Math.round(shown * 100));
      if (shown < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      setLeaving(true);
      root.dataset.loading = 'exit'; // hero entrance starts while the screen wipes away
      exitTimer = setTimeout(() => {
        delete root.dataset.loading;
        try {
          sessionStorage.setItem('aa-intro', '1');
        } catch {
          // Private mode: the loader may show again next visit, which is fine.
        }
      }, EXIT_MS);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(cap);
      clearTimeout(exitTimer);
    };
  }, []);

  return (
    <div className="loader" data-leaving={leaving || undefined} aria-hidden="true">
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-3">
          <Monogram size={40} draw />
          <span className="text-small font-semibold">{site.name}</span>
        </span>
        <span className="font-mono text-micro uppercase tracking-wide opacity-70">
          {site.location.split(',')[0]}, {site.timezone}
        </span>
      </div>

      <div>
        <p className="font-mono text-micro uppercase tracking-wide opacity-70">{site.title}</p>
        <div className="mt-2 flex items-end justify-between gap-6">
          <p className="text-h2 font-medium">I design it. I build it.</p>
          <p className="font-mono text-[length:var(--fs-counter)] leading-none tabular-nums">{String(count).padStart(3, '0')}</p>
        </div>
        <div className="mt-6 h-px w-full bg-current opacity-20" />
        <div className="-mt-px h-px origin-left bg-accent" style={{ transform: `scaleX(${count / 100})` }} />
      </div>
    </div>
  );
}

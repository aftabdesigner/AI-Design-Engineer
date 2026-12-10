'use client';

import { useEffect, useRef, useState } from 'react';

type Props = { value: string; className?: string };

const DURATION = 1100;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Counts a figure like "11M+" up from 0 the first time it scrolls into view.
 * Server HTML and screen readers always get the real value; the motion is
 * skipped with reduced motion and waits for the loading screen to finish.
 */
export function CountUp({ value, className = '' }: Props) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match?.[2] ?? '';
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null); // null = show the real value

  useEffect(() => {
    const el = ref.current;
    if (!el || target === null || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const root = document.documentElement;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        setShown(t < 1 ? Math.round(ease(t) * target) : null);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    let waitLoader: MutationObserver | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        if (root.dataset.loading !== '1') return run();
        waitLoader = new MutationObserver(() => {
          if (root.dataset.loading === '1') return;
          waitLoader?.disconnect();
          run();
        });
        waitLoader.observe(root, { attributeFilter: ['data-loading'] });
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    setShown(0); // only after JS is running, so no-JS visitors never see a 0

    return () => {
      io.disconnect();
      waitLoader?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    // The invisible final value reserves the width, so counting never shifts the layout.
    <span ref={ref} className={`inline-grid tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {value}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {shown === null ? value : `${shown}${suffix}`}
      </span>
    </span>
  );
}

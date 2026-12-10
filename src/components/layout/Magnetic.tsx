'use client';

import { useEffect } from 'react';

const PULL = 0.25; // how far the element follows the cursor, as a share of the distance
const MAX = 8; // px

/**
 * Elements marked data-magnetic lean toward the cursor. One delegated listener for the
 * whole page; only on mouse/trackpad, never with reduced motion. CSS does the easing.
 */
export function Magnetic() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;

    let active: HTMLElement | null = null;
    const reset = (el: HTMLElement) => {
      el.style.removeProperty('--mx');
      el.style.removeProperty('--my');
    };
    const clamp = (n: number) => Math.max(-MAX, Math.min(MAX, n));

    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-magnetic]') ?? null;
      if (active && active !== el) reset(active);
      active = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${clamp((e.clientX - (r.left + r.width / 2)) * PULL)}px`);
      el.style.setProperty('--my', `${clamp((e.clientY - (r.top + r.height / 2)) * PULL)}px`);
    };
    const onLeave = () => {
      if (active) reset(active);
      active = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return null;
}

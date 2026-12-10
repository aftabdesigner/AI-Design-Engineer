'use client';

import { useEffect } from 'react';

const REVEAL = 150; // px radius of the colour lens while hovering
const FOLLOW = 0.2; // lens trails the cursor (0–1 per frame)

type State = { x: number; y: number; tx: number; ty: number; r: number; tr: number; tilt: number; ttilt: number; nx: number; ny: number };

/**
 * Cover interactions for every [data-cover] frame, with one delegated listener:
 * a soft lens that paints colour back into the grey cover (--rx/--ry/--rr) and a 3D tilt
 * of the phones toward the cursor (--tx/--ty, --on). Mouse and trackpad only, never
 * with reduced motion; on touch the covers simply stay in full colour.
 */
export function CoverEffects() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const states = new Map<HTMLElement, State>();
    let active: HTMLElement | null = null;
    let raf = 0;

    const tick = () => {
      raf = 0;
      let busy = false;
      for (const [el, s] of states) {
        const k = still ? 1 : FOLLOW;
        s.x += (s.tx - s.x) * k;
        s.y += (s.ty - s.y) * k;
        s.r += (s.tr - s.r) * (still ? 1 : 0.14);
        s.tilt += (s.ttilt - s.tilt) * (still ? 1 : 0.12);
        el.style.setProperty('--rx', `${s.x.toFixed(1)}px`);
        el.style.setProperty('--ry', `${s.y.toFixed(1)}px`);
        el.style.setProperty('--rr', `${Math.max(0, s.r).toFixed(1)}px`);
        if (!still) {
          const w = el.clientWidth || 1;
          const h = el.clientHeight || 1;
          el.style.setProperty('--tx', ((s.x / w - 0.5) * 2 * s.tilt).toFixed(3));
          el.style.setProperty('--ty', ((s.y / h - 0.5) * 2 * s.tilt).toFixed(3));
          el.style.setProperty('--on', s.tilt.toFixed(3));
        }
        const settled = Math.abs(s.tr - s.r) < 0.5 && Math.abs(s.tx - s.x) < 0.5 && Math.abs(s.ty - s.y) < 0.5 && Math.abs(s.ttilt - s.tilt) < 0.005;
        if (!settled) busy = true;
        else if (s.tr === 0) {
          states.delete(el);
          ['--tx', '--ty', '--on', '--rr'].forEach((p) => el.style.removeProperty(p));
        }
      }
      if (busy) raf = requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const leave = (el: HTMLElement) => {
      const s = states.get(el);
      if (s) {
        s.tr = 0;
        s.ttilt = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      // Cards lay their whole-card link over the cover, so look for the cover in the hovered card too.
      const target = e.target as Element | null;
      let el = target?.closest<HTMLElement>('[data-cover]') ?? target?.closest('article')?.querySelector<HTMLElement>('[data-cover]') ?? null;
      const r = el?.getBoundingClientRect();
      if (r && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) el = null;
      if (active && active !== el) leave(active);
      active = el;
      if (el && r) {
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        let s = states.get(el);
        if (!s) {
          s = { x, y, tx: x, ty: y, r: 0, tr: 0, tilt: 0, ttilt: 0, nx: 0, ny: 0 };
          states.set(el, s);
        }
        s.tx = x;
        s.ty = y;
        s.tr = REVEAL;
        s.ttilt = 1;
      }
      schedule();
    };
    const onLeaveDoc = () => {
      if (active) leave(active);
      active = null;
      schedule();
    };

    document.documentElement.dataset.coverFx = '';
    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeaveDoc);
    return () => {
      delete document.documentElement.dataset.coverFx;
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeaveDoc);
    };
  }, []);

  return null;
}

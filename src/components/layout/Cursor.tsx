'use client';

import { useEffect, useRef } from 'react';

/**
 * A soft ring that trails the mouse. Over links and buttons it grows; over a project it
 * opens into a "View" badge. The system cursor stays visible, so nothing is lost.
 * Mouse and trackpad only, never with reduced motion.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const pos = { x: -100, y: -100 };
    const at = { x: -100, y: -100 };
    let raf = 0;
    let shown = false;

    const frame = () => {
      raf = 0;
      at.x += (pos.x - at.x) * 0.2;
      at.y += (pos.y - at.y) * 0.2;
      el.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
      if (Math.abs(pos.x - at.x) > 0.2 || Math.abs(pos.y - at.y) > 0.2) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!shown) {
        at.x = pos.x;
        at.y = pos.y;
        shown = true;
        el.dataset.on = '';
      }
      const t = e.target as Element | null;
      const mode = t?.closest('[data-cover], #work article') ? 'view' : t?.closest('a, button, [role="button"], label, input') ? 'link' : '';
      if (el.dataset.mode !== mode) el.dataset.mode = mode;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => {
      delete el.dataset.on;
      shown = false;
    };
    const onDown = () => (el.dataset.down = '');
    const onUp = () => delete el.dataset.down;

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="cursor-ring">
      <span className="cursor-ring-dot" />
      <span className="cursor-ring-label">View</span>
    </div>
  );
}

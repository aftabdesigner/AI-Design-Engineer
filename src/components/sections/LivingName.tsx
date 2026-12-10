'use client';

import { useEffect, useRef } from 'react';

const REST = 600; // weight at rest (semibold)
const PEAK = 900; // weight right under the cursor
const RADIUS = 260; // px of influence around the cursor
const EASE = 0.18; // how fast letters follow (0–1 per frame)

type Props = { first: string; last: string };

/**
 * The hero name, letter by letter. Letters near the cursor (or finger) swell to a heavier
 * weight of the variable font and settle back as it moves away. On load a single wave runs
 * across the name, and keeps returning every few seconds while idle. Off with reduced motion and before JS.
 */
export function LivingName({ first, last }: Props) {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = root.current?.closest('h1');
    if (!host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const letters = [...host.querySelectorAll<HTMLElement>('[data-letter]')];
    const current = letters.map(() => REST);
    const target = letters.map(() => REST);
    let centers: { x: number; y: number }[] = [];
    let pointer: { x: number; y: number } | null = null;
    let wave: number | null = null; // ms timestamp the intro wave started
    let raf = 0;
    let visible = true;

    const measure = () => {
      centers = letters.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
    };

    const frame = (now: number) => {
      raf = 0;
      let moving = false;
      const first = centers[0]?.x ?? 0;
      const span = (centers[centers.length - 1]?.x ?? 1) - first || 1;

      letters.forEach((el, i) => {
        let t = REST;
        const c = centers[i];
        if (pointer && c) {
          const d = Math.hypot(pointer.x - c.x, pointer.y - c.y);
          const k = Math.max(0, 1 - d / RADIUS);
          t = REST + (PEAK - REST) * k * k * (3 - 2 * k); // smoothstep falloff
        }
        if (wave !== null && c) {
          // A bump travelling left → right across the name over ~1.1s.
          const head = ((now - wave) / 1100) * (span + RADIUS) - RADIUS / 2;
          const k = Math.max(0, 1 - Math.abs(c.x - first - head) / (RADIUS * 0.6));
          t = Math.max(t, REST + (PEAK - REST) * k);
        }
        target[i] = t;
        const next = current[i]! + (t - current[i]!) * EASE;
        if (Math.abs(next - current[i]!) > 0.5) moving = true;
        current[i] = Math.abs(next - t) < 0.5 ? t : next;
        el.style.fontWeight = String(Math.round(current[i]!));
      });

      if (wave !== null && now - wave > 1500) wave = null;
      if (moving || wave !== null) schedule();
    };
    const schedule = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    const onMove = (x: number, y: number) => {
      pointer = { x, y };
      schedule();
    };
    const onPointer = (e: PointerEvent) => onMove(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) onMove(t.clientX, t.clientY);
    };
    const onLeave = () => {
      pointer = null;
      schedule();
    };
    const onScroll = () => {
      measure();
      if (pointer) schedule();
    };

    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible) {
        measure();
        schedule();
      }
    });
    io.observe(host);

    // Start the intro wave once the loader is gone and the name has risen in.
    const startWave = () => {
      measure();
      wave = performance.now();
      schedule();
    };
    const html = document.documentElement;
    let waitLoader: MutationObserver | undefined;
    let waveTimer = 0;
    // After the intro, the wave keeps coming back every few seconds while nobody is touching the name.
    let idle = 0;
    const armWave = () => {
      waveTimer = window.setTimeout(startWave, 700);
      idle = window.setInterval(() => {
        if (!pointer && visible && !document.hidden) startWave();
      }, 4200);
    };
    if (html.dataset.loading === '1') {
      waitLoader = new MutationObserver(() => {
        if (html.dataset.loading === '1') return;
        waitLoader?.disconnect();
        armWave();
      });
      waitLoader.observe(html, { attributeFilter: ['data-loading'] });
    } else armWave();

    measure();
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('touchend', onLeave, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(waveTimer);
      clearInterval(idle);
      waitLoader?.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('touchend', onLeave);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const split = (word: string) =>
    [...word].map((ch, i) => (
      <span key={i} data-letter="" className="inline-block">
        {ch}
      </span>
    ));

  return (
    <span ref={root} aria-hidden="true" className="contents">
      <span className="block overflow-hidden pb-[0.06em]">
        <span className="rise">{split(first)}</span>
      </span>{' '}
      <span className="flex items-baseline">
        <span className="block overflow-hidden pb-[0.06em]">
          <span className="rise [animation-delay:70ms]">{split(last)}</span>
        </span>
        {/* The full stop is the signature: outside the mask so it can grow past the line on scroll. */}
        <span className="dot-pop relative text-transparent">
          .
          <span aria-hidden="true" className="dot-fill absolute bottom-[0.12em] left-[0.04em] size-[0.15em] rounded-full bg-accent" />
        </span>
      </span>
    </span>
  );
}

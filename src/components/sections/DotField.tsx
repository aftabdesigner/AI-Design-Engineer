'use client';

import { useEffect, useRef } from 'react';

const GAP = 26; // px between dots
const BASE = 1; // dot radius at rest
const GROW = 2.6; // extra radius right under the cursor
const RADIUS = 190; // px of influence
const PUSH = 9; // px dots lean away from the cursor
const RING_SPEED = 0.55; // px per ms for the tap ripple

type RGB = [number, number, number];
const toRGB = (v: string): RGB => {
  const s = v.trim();
  if (s.startsWith('#')) {
    const h = s.length === 4 ? [...s.slice(1)].map((c) => c + c).join('') : s.slice(1, 7);
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
  }
  const m = s.match(/\d+(\.\d+)?/g);
  return m ? (m.slice(0, 3).map(Number) as RGB) : [128, 128, 128];
};
const mix = (a: RGB, b: RGB, t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i]! - v) * t)).join(',')})`;

/**
 * A quiet dot grid behind the hero, like a design canvas. Dots near the cursor (or finger)
 * grow, lean away and warm to the accent; a tap sends a ripple through the grid.
 * A slow swell and a wandering glow keep it moving on its own while it is on screen. Static grid with reduced motion.
 */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let ink: RGB = [200, 200, 200];
    let accent: RGB = [185, 61, 12];
    let pointer: { x: number; y: number } | null = null;
    let smooth = { x: 0, y: 0 };
    let strength = 0; // 0–1, fades the influence in and out
    let rings: { x: number; y: number; t: number }[] = [];
    let raf = 0;
    let visible = true;

    let palette: string[] = [];
    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      ink = toRGB(css.getPropertyValue('--c-border-strong'));
      accent = toRGB(css.getPropertyValue('--c-accent'));
      palette = Array.from({ length: 21 }, (_, i) => mix(ink, accent, i / 20));
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw(performance.now());
    };

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      rings = rings.filter((r) => (now - r.t) * RING_SPEED < Math.max(w, h));
      const ox = (w % GAP) / 2;
      const oy = (h % GAP) / 2;
      for (let y = oy; y <= h; y += GAP) {
        for (let x = ox; x <= w; x += GAP) {
          let k = 0;
          let dx = 0;
          let dy = 0;
          if (strength > 0.001) {
            const ddx = x - smooth.x;
            const ddy = y - smooth.y;
            const d = Math.hypot(ddx, ddy);
            if (d < RADIUS) {
              const f = 1 - d / RADIUS;
              k = f * f * strength;
              if (d > 0.01) {
                dx = (ddx / d) * PUSH * k;
                dy = (ddy / d) * PUSH * k;
              }
            }
          }
          for (const r of rings) {
            const front = (now - r.t) * RING_SPEED;
            const d = Math.hypot(x - r.x, y - r.y);
            const band = Math.max(0, 1 - Math.abs(d - front) / 36);
            const fade = Math.max(0, 1 - front / 700);
            k = Math.max(k, band * fade);
          }
          // A slow diagonal swell rolls across the grid on its own.
          const wv = 0.5 + 0.5 * Math.sin(x * 0.011 + y * 0.007 - now * 0.0016);
          k = Math.max(k, wv ** 6 * 0.45);
          ctx.fillStyle = palette[Math.round(Math.min(1, k * 1.4) * 20)]!;
          ctx.beginPath();
          ctx.arc(x + dx, y + dy, BASE + GROW * k, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const frame = (now: number) => {
      raf = 0;
      // With no cursor, a soft glow wanders through the grid by itself; the cursor takes over when it arrives.
      const ghost = { x: w * (0.5 + 0.4 * Math.sin(now * 0.00023)), y: h * (0.5 + 0.34 * Math.sin(now * 0.00031 + 1)) };
      const aim = pointer ?? ghost;
      const target = pointer ? 1 : 0.7;
      strength += (target - strength) * 0.06;
      const follow = pointer ? 0.22 : 0.05;
      smooth.x += (aim.x - smooth.x) * follow;
      smooth.y += (aim.y - smooth.y) * follow;
      draw(now);
      schedule();
    };
    const schedule = () => {
      if (!raf && visible && !still) raf = requestAnimationFrame(frame);
    };

    const local = (cx: number, cy: number) => {
      const r = canvas.getBoundingClientRect();
      return { x: cx - r.left, y: cy - r.top, inside: cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom };
    };
    const onPointer = (e: PointerEvent) => {
      const p = local(e.clientX, e.clientY);
      if (p.inside) {
        if (!pointer && strength < 0.01) smooth = { x: p.x, y: p.y };
        pointer = { x: p.x, y: p.y };
      } else pointer = null;
      schedule();
    };
    const onDown = (e: PointerEvent) => {
      const p = local(e.clientX, e.clientY);
      if (!p.inside) return;
      rings.push({ x: p.x, y: p.y, t: performance.now() });
      if (rings.length > 4) rings.shift();
      schedule();
    };
    const onLeave = () => {
      pointer = null;
      schedule();
    };
    // A finger lifting ends its influence; a mouse button release does not.
    const onUp = (e: PointerEvent) => {
      if (e.pointerType === 'touch') onLeave();
    };

    readColors();
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const themeWatch = new MutationObserver(() => {
      readColors();
      draw(performance.now());
    });
    themeWatch.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible) schedule();
    });
    io.observe(canvas);

    if (!still) {
      window.addEventListener('pointermove', onPointer, { passive: true });
      window.addEventListener('pointerdown', onDown, { passive: true });
      window.addEventListener('pointerup', onUp, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeWatch.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="dot-field pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

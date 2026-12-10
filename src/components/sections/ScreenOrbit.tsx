'use client';

import { useEffect, useRef } from 'react';

/** Real screens from the case studies, in orbit order. */
export const ORBIT_SCREENS = [
  '/work/phone-cleaner/01-home.webp',
  '/work/wallhub/05-home.webp',
  '/work/coinify/04-home.webp',
  '/work/phone-cleaner/02-junk-found.webp',
  '/work/wallhub/13-ai-creator.webp',
  '/work/coinify/12-all-coins.webp',
  '/work/phone-cleaner/03-battery.webp',
  '/work/wallhub/08-24-hours.webp',
  '/work/coinify/16-recent-scans.webp',
  '/work/wallhub/07-category.webp',
];

const PHONE = 9 / 19.5; // width / height of a screen
const RADIUS = 2.7; // ring radius in scene units
const SPIN = 0.22; // rad per second on its own

/**
 * The hero centrepiece: my app screens as phones on a slowly turning 3D ring (WebGL via
 * three.js, loaded after the page is up so it never delays the first paint). It turns by
 * itself, leans toward the cursor, and spins a little faster while you scroll.
 * With reduced motion it renders once, still. Decorative: hidden from screen readers.
 */
export function ScreenOrbit({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stop = () => {};
    let cancelled = false;

    const boot = async () => {
      const THREE = await import('three');
      const canvas = ref.current;
      if (cancelled || !canvas) return;
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
      } catch {
        return; // No WebGL: the hero simply has no ring.
      }
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
      const tilt = new THREE.Group();
      const ring = new THREE.Group();
      tilt.add(ring);
      scene.add(tilt);

      // Rounded-corner mask shared by every screen and bezel.
      const mask = document.createElement('canvas');
      mask.width = 256;
      mask.height = Math.round(256 / PHONE);
      const m = mask.getContext('2d')!;
      m.fillStyle = 'black';
      m.fillRect(0, 0, mask.width, mask.height);
      m.fillStyle = 'white';
      m.beginPath();
      m.roundRect(0, 0, mask.width, mask.height, 34);
      m.fill();
      const alpha = new THREE.CanvasTexture(mask);

      const css = () => getComputedStyle(document.documentElement);
      const bezelMat = new THREE.MeshBasicMaterial({ alphaMap: alpha, alphaTest: 0.5, side: THREE.DoubleSide });
      scene.fog = new THREE.Fog(0xffffff, 8, 14);
      const readColors = () => {
        const s = css();
        bezelMat.color.set(s.getPropertyValue('--c-device').trim() || 'black');
        (scene.fog as InstanceType<typeof THREE.Fog>).color.set(s.getPropertyValue('--c-bg').trim() || 'white');
      };
      readColors();

      const H = 2.15;
      const W = H * PHONE;
      const screenGeo = new THREE.PlaneGeometry(W, H);
      const bezelGeo = new THREE.PlaneGeometry(W * 1.07, H * 1.032);
      const loader = new THREE.TextureLoader();
      const textures: InstanceType<typeof THREE.Texture>[] = [];
      const phones: InstanceType<typeof THREE.Group>[] = [];
      let loaded = 0;

      ORBIT_SCREENS.forEach((src, i) => {
        const a = (i / ORBIT_SCREENS.length) * Math.PI * 2;
        const phone = new THREE.Group();
        phone.position.set(Math.sin(a) * RADIUS, 0, Math.cos(a) * RADIUS);
        phone.rotation.y = a;

        const bezel = new THREE.Mesh(bezelGeo, bezelMat);
        bezel.position.z = -0.006;
        const tex = loader.load(src, (t) => {
          // Cover-fit from the top, like object-fit: cover; object-position: top.
          const img = t.image as { width: number; height: number };
          const ia = img.width / img.height;
          if (ia < PHONE) {
            t.repeat.set(1, ia / PHONE);
            t.offset.set(0, 1 - ia / PHONE);
          } else {
            t.repeat.set(PHONE / ia, 1);
            t.offset.set((1 - PHONE / ia) / 2, 0);
          }
          t.needsUpdate = true;
          loaded++;
          if (loaded === ORBIT_SCREENS.length) canvas.dataset.ready = '';
          if (still) render(performance.now());
        });
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        textures.push(tex);
        const screen = new THREE.Mesh(screenGeo, new THREE.MeshBasicMaterial({ map: tex, alphaMap: alpha, alphaTest: 0.5 }));
        phone.add(bezel, screen);
        ring.add(phone);
        phones.push(phone);
      });

      // Fit the whole ring in the canvas whatever its shape.
      const resize = () => {
        const w = canvas.clientWidth || 1;
        const h = canvas.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const needW = (RADIUS + W) * 2 * 1.05;
        const needH = H * 2.1;
        const dist = Math.max(needW / (2 * halfTan * camera.aspect), needH / (2 * halfTan)) + RADIUS * 0.4;
        camera.position.set(0, 0, dist);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
        const fog = scene.fog as InstanceType<typeof THREE.Fog>;
        fog.near = dist - RADIUS * 0.3;
        fog.far = dist + RADIUS * 2.2;
        if (still) render(performance.now());
      };

      let angle = 0.35;
      let last = performance.now();
      const pointer = { x: 0, y: 0 };
      const lean = { x: 0, y: 0 };
      let scrollBoost = 0;
      let lastScroll = window.scrollY;

      const render = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!still) {
          scrollBoost *= 0.92;
          angle += dt * SPIN + scrollBoost;
          lean.x += (pointer.x - lean.x) * 0.05;
          lean.y += (pointer.y - lean.y) * 0.05;
          phones.forEach((p, i) => (p.position.y = Math.sin(now * 0.0011 + i * 1.3) * 0.07));
        }
        ring.rotation.y = angle;
        tilt.rotation.set(0.2 + lean.y * 0.18, lean.x * 0.45, -0.09);
        renderer.render(scene, camera);
      };

      let raf = 0;
      let visible = true;
      const loop = (now: number) => {
        raf = 0;
        render(now);
        schedule();
      };
      const schedule = () => {
        if (!raf && visible && !still) raf = requestAnimationFrame(loop);
      };

      const onPointer = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      const onScroll = () => {
        const d = window.scrollY - lastScroll;
        lastScroll = window.scrollY;
        scrollBoost = Math.max(-0.04, Math.min(0.04, scrollBoost + d * 0.0006));
      };

      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);
      const io = new IntersectionObserver(([e]) => {
        visible = !!e?.isIntersecting;
        if (visible) {
          last = performance.now();
          schedule();
        }
      });
      io.observe(canvas);
      const themeWatch = new MutationObserver(() => {
        readColors();
        if (still) render(performance.now());
      });
      themeWatch.observe(document.documentElement, { attributeFilter: ['data-theme'] });
      if (!still) {
        window.addEventListener('pointermove', onPointer, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
      }
      schedule();

      stop = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        themeWatch.disconnect();
        window.removeEventListener('pointermove', onPointer);
        window.removeEventListener('scroll', onScroll);
        textures.forEach((t) => t.dispose());
        alpha.dispose();
        screenGeo.dispose();
        bezelGeo.dispose();
        bezelMat.dispose();
        renderer.dispose();
      };
    };

    // Start after the loader has gone and the page is idle, so the 3D never slows the first paint.
    const html = document.documentElement;
    let timer = 0;
    const later = () => (timer = window.setTimeout(boot, 250));
    let wait: MutationObserver | undefined;
    if (html.dataset.loading === '1') {
      wait = new MutationObserver(() => {
        if (html.dataset.loading === '1') return;
        wait?.disconnect();
        later();
      });
      wait.observe(html, { attributeFilter: ['data-loading'] });
    } else later();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      wait?.disconnect();
      stop();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`screen-orbit ${className}`} />;
}

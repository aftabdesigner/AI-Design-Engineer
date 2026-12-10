'use client';

import { useSyncExternalStore } from 'react';
import { Icon } from '@/components/ui/Icon';

type Theme = 'light' | 'dark';

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

const getTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

export function ThemeToggle() {
  // Server renders nothing theme-specific; the real value is read after hydration.
  const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, () => null);
  const next: Theme = theme === 'dark' ? 'light' : 'dark';

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('theme', next);
      } catch {
        // Private mode: the choice just won't persist.
      }
    };
    // The new theme spreads out in a circle from the button (View Transitions API).
    // Without support, or with reduced motion, it simply switches.
    const root = document.documentElement;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || still) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    root.style.setProperty('--vt-x', `${x}px`);
    root.style.setProperty('--vt-y', `${y}px`);
    root.style.setProperty('--vt-r', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
    root.dataset.themeSwitch = '';
    const t = document.startViewTransition(apply);
    t.finished.finally(() => delete root.dataset.themeSwitch);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      className="grid size-11 place-items-center rounded-md text-fg-muted transition-colors transition-quick hover:text-fg"
    >
      {theme && <Icon name={theme === 'dark' ? 'sun' : 'moon'} />}
    </button>
  );
}
